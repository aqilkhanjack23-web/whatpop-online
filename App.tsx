
import { useEffect, useState } from 'react'

type Rarity = 'N' | 'R' | 'SR' | 'SSR'
type Shape = 'potato' | 'long' | 'wide' | 'tall' | 'bumpy' | 'carrot' | 'pear' | 'strange' | 'round'

type Character = {
  id: number
  name: string
  color: string
  shape: Shape
  rarity: Rarity
  quote: string
}

type SaveData = {
  seeds: number
  draws: number
  owned: number[]
  claimed: string[]
}

const names = [
  'じゃがいも','金のじゃがいも','にんじん','たまねぎ','トマト',
  'なす','きゅうり','だいこん','さつまいも','かぼちゃ',
  'ピーマン','パプリカ','ブロッコリー','カリフラワー','とうもろこし',
  'しいたけ','マッシュルーム','れんこん','ごぼう','キャベツ',
  'レタス','ほうれんそう','アスパラ','セロリ','ズッキーニ',
  'ラディッシュ','ビーツ','しょうが','にんにく','さといも',
  'りんご','みかん','レモン','もも','なし',
  'ぶどう','いちご','すいか','メロン','パイナップル',
  'バナナ','マンゴー','キウイ','さくらんぼ','ブルーベリー',
  'ココナッツ','アボカド','ドラゴンフルーツ','パパイヤ','ライチ',
  'まめ','えだまめ','ピーナッツ','くり','オリーブ',
  '白なす','紫キャベツ','赤たまねぎ','黄にんじん','黒だいこん',
  '星のやさい','王様トマト','巨大きゅうり','虹色ピーマン','ダイヤいも',
  'ミニかぼちゃ','とげとげメロン','ふわふわブロッコリー','長すぎごぼう',
  'まんまるレモン','ねじれにんじん','夜のなす','黄金とうもろこし',
  '銀色りんご','宇宙いちご','伝説のアボカド','幻のドラゴンフルーツ',
  '謎の野菜','腐ったじゃがいも'
]

const colors = [
  '#bd914f','#f5c84c','#f28a35','#c78b36','#e84b42',
  '#8350a9','#55aa62','#e8e2ca','#a95c35','#e8a53e',
  '#70a94d','#e85c43','#4c9c53','#e7e2d4','#f2c83d',
  '#b38b68','#d9c5a5','#d7c6a5','#a77b48','#79a94d',
  '#78b65b','#4d9a55','#7cbf68','#9cbd75','#72aa50',
  '#db5c58','#a94e65','#c7a16a','#e9e2d0','#9b8c68',
  '#dc4a4a','#f29b35','#f2d34c','#e9a2a1','#d8c7a4',
  '#7651a2','#e84b76','#3c9d58','#c4a34c','#bd9c38',
  '#e8d34c','#e6a33e','#83a94c','#c94c54','#657cc2',
  '#8c7157','#83a65a','#d95d8a','#e5a94c','#e9d4a0',
  '#b8a36b','#6b9c48','#c58b48','#986d43','#778e4e',
  '#d4d2d0','#8063a9','#ad4e4e','#e8bc46','#4b4245',
  '#83b4b5','#d94e3f','#4eaa72','#e7c94a','#b6b9c4',
  '#e7a34c','#6a9c53','#91b68c','#aa8554','#e5db55',
  '#d6a04b','#493c6e','#e9c04b','#c4c4c4','#d75c9c',
  '#5e9b65','#c1a66c','#8b6c9c','#80634b','#51483f'
]

const shapes: Shape[] = [
  'potato','potato','carrot','wide','round',
  'tall','long','long','potato','wide',
  'strange','wide','bumpy','bumpy','long',
  'round','round','strange','long','wide',
  'wide','long','long','long','potato',
  'round','potato','strange','strange','potato',
  'round','round','long','round','pear',
  'bumpy','round','wide','round','strange',
  'long','pear','potato','round','round',
  'round','pear','strange','pear','round',
  'round','round','round','round','round',
  'tall','wide','wide','long','long',
  'strange','wide','long','strange','potato',
  'round','bumpy','bumpy','long','round',
  'strange','tall','long','round','round',
  'pear','strange','strange','potato'
]

const quotes = [
  'え、僕？もっといいのいると思った？',
  '当たりかと思った？はい残念！アハハ！',
  '君より背が高いかもね。',
  '皮をむいても君の期待は出てこないよ。',
  'その顔なに？僕のせい？',
  '細い？君に言われたくないな。',
  '紫色だけど、君より存在感あるでしょ。',
  '苦い顔してるね。僕を見たから？',
  '粒を数えてるの？暇なんだね。',
  '僕の頭、君より賢そうでしょ。',
  'シャキシャキだよ。君の反応よりね。',
  '重い？君の期待ほどじゃないよ。',
  '白いだけ？君のコメントより個性あるよ。',
  'ほくほくです。君の財布は冷え冷え？',
  '近づかないで。君の運が移りそう。',
  '傘はあるけど、君を入れる場所はないよ。',
  '赤いからって怒ってると思った？君ほどじゃない。',
  '滑ったのは僕じゃなくて君のギャグ。',
  'つぶつぶまでかわいい。君はどうかな？',
  '仲間がいない？君も一緒じゃん。',
  'すっぱい顔してるね。僕のせいにしないで。',
  '桃です。君の期待は甘くないね。',
  '種を数えるの？他にやることないの？',
  'なしです。君の運もなし？',
  '中身は秘密。君の実力も秘密だね。',
  'ピーマンと間違えた？見る目ないね。',
  '黄色担当です。君は何担当？',
  'ちょっとおしゃれ。君も見習ったら？',
  '見た目に全振り。君は何に全振りしたの？',
  '毛があるよ。君には関係ないけど。',
  '南国育ちです。君のテンションは寒いね。',
  'トゲトゲだけど君より優しいよ。',
  '葉っぱがいっぱい。君の知識も増えるといいね。',
  '穴は個性。君の言い訳も穴だらけ。',
  '白くてもレア。君もいつかね。',
  '金色だよ。あっちの金のじゃがいもより期待できるかも？',
  '虹色だよ。君の運は何色？',
  '王様です。君は家来でいいよ。',
  'ダイヤ級です。君の運とは違うね。',
  '紫色です。君のセンスより上品かな。',
  '黒いけど怖くないよ。君の結果の方が怖いね。',
  '白なすです。普通じゃないっていいでしょ？',
  '複雑な形でしょ。君の説明より分かりやすいよ。',
  '紫のカリフラワー。君の顔も紫にしてあげようか？',
  '小さいけど頑張ってるよ。見習ってね。',
  '色が濃い？君の運の薄さよりマシだよ。',
  '星形だよ。君の成績も星になるといいね。',
  'きゅうりじゃないよ。ちゃんと見てる？',
  '僕は僕。君は君。つまり普通だね。',
  '苦いよ。君の結果よりはマシかな。',
  '大根じゃないよ。間違えるなんて大根役者だね。',
  '長いです。君の待ち時間よりね。',
  '赤たまねぎです。君の涙の理由は知らないよ。',
  'ぬるっと登場。君の反応はカチカチだね。',
  '細くても根性あるよ。君はどう？',
  'ちょっと刺激的。君の毎日よりね。',
  '中身が気になる？君の中身も見せてよ。',
  '小さいけど見えてるよ。君のミスもね。',
  '今日は一人です。友達？君に聞いてみたら？',
  '上品でしょ。君のガチャ運とは大違い。',
  '南国生まれです。君の運は冬眠中？',
  '皮はゴツゴツ。君の言い訳もゴツゴツだね。',
  '背筋ピン！君も姿勢くらい直したら？',
  '香りが強い？君の存在感よりはね。',
  '成長中です。君の運も成長するといいね。',
  'ふわふわです。君の頭の中も？',
  '大きく育ちました。君の期待は小さいね。',
  'みんな細いです。君の観察力も細いね。',
  '地味って言った？君の結果ほどじゃないよ。',
  '青りんごです。赤い方がよかった？残念。',
  '星になれるよ。君はまず地上で頑張って。',
  '変わったレモンです。君の運ほどじゃないけど。',
  '深い色でしょう？君の考えは浅そうだね。',
  '巨大です。君の驚きも巨大だね。',
  'ここはどこ？君の運の墓場かな？',
  'まだ眠いです。君の結果を見て眠くなった。',
  '怒ってない！！君の引きの悪さに呆れただけ！',
  '王冠じゃないよ。君に王様はまだ早いね。',
  '名前がありません。君の運にも名前をつけようか？',
  '焦げちゃった。君の期待も焦げたね。',
  'うわ、僕を引いたの？運を使う場所そこ！？'
]

const characters: Character[] = names.map((name, id) => ({
  id,
  name,
  color: colors[id],
  shape: shapes[id],
  rarity:
    id === 1 || id === 79 ? 'SSR' :
    id >= 65 && id <= 78 ? 'SR' :
    id >= 35 && id <= 64 ? 'R' : 'N',
  quote: quotes[id]
}))

const missions = [
  { id: 'draw1', title: 'ガチャを1回引く', reward: 20 },
  { id: 'draw10', title: 'ガチャを10回引く', reward: 100 },
  { id: 'collect5', title: 'キャラを5体集める', reward: 50 },
  { id: 'collect20', title: 'キャラを20体集める', reward: 150 },
  { id: 'sr', title: 'SR以上を集める', reward: 100 },
  { id: 'gold', title: '金のじゃがいもを集める', reward: 300 },
  { id: 'rotten', title: '腐ったじゃがいもを集める', reward: 500 }
]

const initialSave: SaveData = {
  seeds: 100,
  draws: 0,
  owned: [],
  claimed: []
}

function CharacterArt({
  character,
  size = 120
}: {
  character: Character
  size?: number
}) {
  return (
    <div className="character-stage" style={{ width: size, height: size * 1.3 }}>
      <div className={`character-body body-${character.shape}`}>
        <div
          className={`body-color deco-${character.id % 8}`}
          style={{ backgroundColor: character.color }}
        />
      </div>

      <div className="character-face">
        <span className="eye" />
        <span className="eye" />
        <span className="mouth" />
      </div>

      <div className="arm arm-left" />
      <div className="arm arm-right" />
      <div className="leg leg-left" />
      <div className="leg leg-right" />

      {character.id % 4 === 0 && <div className="leaf-detail" />}
    </div>
  )
}

function App() {
  const [save, setSave] = useState<SaveData>(initialSave)
  const [page, setPage] = useState<'home' | 'collection' | 'missions'>('home')
  const [lastResults, setLastResults] = useState<Character[]>([])
  const [opening, setOpening] = useState(false)
  const [capsuleOpen, setCapsuleOpen] = useState(false)
  const [previewCharacter, setPreviewCharacter] = useState<Character | null>(null)
  const [capsuleStyle, setCapsuleStyle] = useState('blue')
  const [message, setMessage] = useState('カプセルを開けてキャラを集めよう！')
  const [filter, setFilter] = useState<'ALL' | Rarity>('ALL')

  useEffect(() => {
    try {
      const stored = localStorage.getItem('whatpop-save-v1')
      if (stored) {
        const parsed = JSON.parse(stored) as SaveData
        setSave({
          seeds: Number(parsed.seeds) || 0,
          draws: Number(parsed.draws) || 0,
          owned: Array.isArray(parsed.owned) ? parsed.owned : [],
          claimed: Array.isArray(parsed.claimed) ? parsed.claimed : []
        })
      }
    } catch {
      console.warn('セーブデータを読み込めませんでした')
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('whatpop-save-v1', JSON.stringify(save))
  }, [save])

  const ownedCharacters = characters.filter(c => save.owned.includes(c.id))
  const rareCount = ownedCharacters.filter(
    c => c.rarity === 'SR' || c.rarity === 'SSR'
  ).length

  function isMissionComplete(id: string) {
    switch (id) {
      case 'draw1': return save.draws >= 1
      case 'draw10': return save.draws >= 10
      case 'collect5': return save.owned.length >= 5
      case 'collect20': return save.owned.length >= 20
      case 'sr': return rareCount >= 1
      case 'gold': return save.owned.includes(1)
      case 'rotten': return save.owned.includes(79)
      default: return false
    }
  }

  function claimMission(id: string, reward: number) {
    if (!isMissionComplete(id) || save.claimed.includes(id)) return

    setSave(prev => ({
      ...prev,
      seeds: prev.seeds + reward,
      claimed: [...prev.claimed, id]
    }))
    setMessage(`ミッション達成！ ${reward}個の種を獲得！`)
  }

  function getRandomCharacter(): Character {
    const roll = Math.random() * 100

    if (roll < 0.1) return characters[79]
    if (roll < 0.6) return characters[1]

    if (roll < 70.6) {
      const pool = characters.filter(c => c.rarity === 'N')
      return pool[Math.floor(Math.random() * pool.length)]
    }

    if (roll < 94.6) {
      const pool = characters.filter(c => c.rarity === 'R')
      return pool[Math.floor(Math.random() * pool.length)]
    }

    const pool = characters.filter(c => c.rarity === 'SR')
    return pool[Math.floor(Math.random() * pool.length)]
  }

  function draw(amount: number) {
    const cost = amount * 10

    if (save.seeds < cost) {
      setMessage('種が足りないよ！ミッションで集めよう。')
      return
    }

    if (opening || capsuleOpen) return

    setOpening(true)
    setCapsuleOpen(false)
    setLastResults([])

    const results = Array.from({ length: amount }, () => getRandomCharacter())
    const uniqueIds = [...new Set(results.map(c => c.id))]
    const newIds = uniqueIds.filter(id => !save.owned.includes(id))
    const duplicates = amount - newIds.length

    const special = results.find(c => c.id === 79)
    const golden = results.find(c => c.id === 1)
    const ssr = results.find(c => c.rarity === 'SSR')
    const sr = results.find(c => c.rarity === 'SR')
    const featured = special || golden || ssr || sr || results[0]

    setPreviewCharacter(featured)

    setCapsuleStyle(
      special ? 'rotten' :
      golden || ssr ? 'rainbow' :
      sr ? 'gold' :
      results.some(c => c.rarity === 'R') ? 'purple' : 'blue'
    )

    setMessage('カプセルが揺れている……！')

    window.setTimeout(() => {
      setOpening(false)
      setCapsuleOpen(true)
      setMessage('カプセルオープン！！')

      window.setTimeout(() => {
        setLastResults(results)
        setPreviewCharacter(null)
        setCapsuleOpen(false)

        setSave(prev => ({
          ...prev,
          seeds: prev.seeds - cost + duplicates * 5,
          draws: prev.draws + amount,
          owned: [...new Set([...prev.owned, ...results.map(c => c.id)])]
        }))

        if (special) setMessage(special.quote)
        else if (golden) setMessage(golden.quote)
        else if (duplicates > 0) {
          setMessage(`かぶりが ${duplicates}体！おまけで種を ${duplicates * 5}個ゲット！`)
        } else {
          setMessage(featured.quote)
        }
      }, 950)
    }, 1200)
  }

  function resetSave() {
    if (!window.confirm('本当にセーブデータをリセットする？')) return
    setSave(initialSave)
    setLastResults([])
    setPreviewCharacter(null)
    setMessage('データをリセットしました。')
  }

  const visibleCharacters = ownedCharacters.filter(
    c => filter === 'ALL' || c.rarity === filter
  )

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">WHAT<span>POP!</span></div>
        <div className="seed-count">🌱 {save.seeds} 種</div>
      </header>

      <nav className="navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>ガチャ</button>
        <button className={page === 'collection' ? 'active' : ''} onClick={() => setPage('collection')}>図鑑 ({save.owned.length}/80)</button>
        <button className={page === 'missions' ? 'active' : ''} onClick={() => setPage('missions')}>ミッション</button>
      </nav>

      <main>
        {page === 'home' && (
          <section className="home-page">
            <div className="section-heading">
              <p className="eyebrow">WHATPOP COLLECTION</p>
              <h1>キャラを集めよう！</h1>
              <p>カプセルの中には何が入っているかな？</p>
            </div>

            <div className={`capsule-area ${opening ? 'shaking' : ''} ${capsuleOpen ? 'capsule-is-open' : ''}`}>
              <div className={`capsule capsule-${capsuleStyle}`}>
                <div className="capsule-top" />
                <div className="capsule-bottom" />
                <div className="capsule-line" />
              </div>

              {capsuleOpen && previewCharacter && (
                <div className="capsule-reveal">
                  <CharacterArt character={previewCharacter} size={125} />
                </div>
              )}

              {opening && <div className="sparkles">✦　✧　✦</div>}
              {capsuleOpen && <div className="open-flash" />}
            </div>

            <div className="speech">{message}</div>

            <div className="draw-buttons">
              <button className="draw-button" onClick={() => draw(1)} disabled={opening || capsuleOpen}>
                <span>1回ガチャ</span>
                <small>🌱 10 種</small>
              </button>
              <button className="draw-button special-button" onClick={() => draw(10)} disabled={opening || capsuleOpen}>
                <span>10回ガチャ</span>
                <small>🌱 100 種</small>
              </button>
            </div>

            <div className="rates">
              <h3>出現確率</h3>
              <div className="rate-row"><span>N</span><b>70%</b></div>
              <div className="rate-row"><span>R</span><b>24%</b></div>
              <div className="rate-row"><span>SR</span><b>5.4%</b></div>
              <div className="rate-row"><span>金のじゃがいも</span><b>0.5%</b></div>
              <div className="rate-row"><span>腐ったじゃがいも</span><b>0.1%</b></div>
            </div>

            {lastResults.length > 0 && (
              <div className="result-area">
                <h2>今回の結果</h2>
                <div className="result-grid">
                  {lastResults.map((c, i) => (
                    <div className="result-card" key={`${c.id}-${i}`}>
                      <span className={`rarity rarity-${c.rarity}`}>{c.rarity}</span>
                      <CharacterArt character={c} size={82} />
                      <b>{c.name}</b>
                      <small>{c.quote}</small>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {page === 'collection' && (
          <section>
            <div className="section-heading">
              <p className="eyebrow">YOUR COLLECTION</p>
              <h1>キャラ図鑑</h1>
              <p>集めたキャラをチェックしよう。</p>
            </div>

            <div className="filter-row">
              {(['ALL', 'N', 'R', 'SR', 'SSR'] as const).map(r => (
                <button
                  key={r}
                  className={filter === r ? 'filter-active' : ''}
                  onClick={() => setFilter(r)}
                >
                  {r === 'ALL' ? '全部' : r}
                </button>
              ))}
            </div>

            <div className="collection-grid">
              {visibleCharacters.map(c => (
                <div className="collection-card" key={c.id}>
                  <span className={`rarity rarity-${c.rarity}`}>{c.rarity}</span>
                  <CharacterArt character={c} size={90} />
                  <b>{c.name}</b>
                  <small>#{String(c.id + 1).padStart(2, '0')}</small>
                </div>
              ))}
              {visibleCharacters.length === 0 && (
                <p className="empty-message">まだこのレア度のキャラを持っていないよ。</p>
              )}
            </div>
          </section>
        )}

        {page === 'missions' && (
          <section>
            <div className="section-heading">
              <p className="eyebrow">CHALLENGES</p>
              <h1>ミッション</h1>
              <p>ミッションをクリアして種を集めよう。</p>
            </div>

            <div className="mission-list">
              {missions.map(m => {
                const complete = isMissionComplete(m.id)
                const claimed = save.claimed.includes(m.id)

                return (
                  <div className="mission-card" key={m.id}>
                    <div className="mission-info">
                      <b>{m.title}</b>
                      <small>報酬：🌱 {m.reward} 種</small>
                    </div>
                    <button
                      disabled={!complete || claimed}
                      onClick={() => claimMission(m.id, m.reward)}
                    >
                      {claimed ? '受取済み' : complete ? '受け取る' : '未達成'}
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        )}
      </main>

      <footer>
        <p>WHATPOP! — Collect them all.</p>
        <button className="reset-button" onClick={resetSave}>セーブデータをリセット</button>
      </footer>

      <style>{`
        * { box-sizing: border-box; }

        body {
          margin: 0;
          background: #10100f;
          color: #f5eddb;
          font-family: Arial, "Noto Sans JP", sans-serif;
        }

        button { font: inherit; cursor: pointer; }
        button:disabled { cursor: not-allowed; opacity: .5; }

        .app { min-height: 100vh; }

        .topbar {
          height: 70px;
          padding: 0 6%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          background: #171612;
          border-bottom: 1px solid #574522;
        }

        .logo {
          font-size: 25px;
          font-weight: 1000;
          letter-spacing: 2px;
        }

        .logo span { color: #e7bd57; }

        .seed-count {
          color: #f4d477;
          background: #292316;
          border: 1px solid #725b2b;
          border-radius: 30px;
          padding: 10px 17px;
          font-weight: bold;
        }

        .navigation {
          display: flex;
          justify-content: center;
          gap: 10px;
          padding: 16px;
          background: #14130f;
          border-bottom: 1px solid #30291b;
        }

        .navigation button, .filter-row button {
          background: #24221c;
          color: #bdb5a3;
          border: 1px solid #49402c;
          border-radius: 9px;
          padding: 10px 20px;
        }

        .navigation button.active, .filter-row button.filter-active {
          color: #17130b;
          background: #e5bd5e;
          border-color: #e5bd5e;
          font-weight: bold;
        }

        main {
          max-width: 1050px;
          padding: 35px 20px 70px;
          margin: auto;
        }

        .section-heading {
          text-align: center;
          margin-bottom: 30px;
        }

        .eyebrow {
          color: #d5ad53;
          letter-spacing: 3px;
          font-size: 11px;
          font-weight: bold;
        }

        h1 { font-size: clamp(26px, 5vw, 38px); margin: 8px 0; }
        .section-heading p:last-child { color: #aaa18f; }

        /* カプセル */
        .capsule-area {
          height: 290px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 700px;
        }

        .capsule {
          position: relative;
          width: 150px;
          height: 150px;
          filter: drop-shadow(0 15px 12px #0009);
        }

        .capsule-top, .capsule-bottom {
          position: absolute;
          left: 0;
          width: 150px;
          height: 76px;
          border: 3px solid #ffffff88;
        }

        .capsule-top {
          top: 0;
          border-radius: 80px 80px 8px 8px;
          z-index: 2;
          transition: transform .8s cubic-bezier(.2,.8,.3,1);
        }

        .capsule-bottom {
          bottom: 0;
          border-radius: 8px 8px 80px 80px;
          z-index: 1;
          transition: transform .8s cubic-bezier(.2,.8,.3,1);
        }

        .capsule-line {
          position: absolute;
          z-index: 4;
          left: 0;
          top: 70px;
          width: 150px;
          height: 10px;
          background: #ffffff55;
          border-top: 2px solid #ffffff99;
          border-bottom: 2px solid #0005;
          transition: opacity .2s;
        }

        .capsule-blue .capsule-top {
          background: linear-gradient(135deg,#85d8ed,#2475b7);
        }
        .capsule-blue .capsule-bottom {
          background: linear-gradient(135deg,#d9f4ff,#5b9bd0);
        }

        .capsule-purple .capsule-top {
          background: linear-gradient(135deg,#d2a3ff,#7542ad);
        }
        .capsule-purple .capsule-bottom {
          background: linear-gradient(135deg,#ead9ff,#9668c8);
        }

        .capsule-gold .capsule-top {
          background: linear-gradient(135deg,#fff0a4,#c58b19);
        }
        .capsule-gold .capsule-bottom {
          background: linear-gradient(135deg,#fff3bd,#d9a936);
        }

        .capsule-rainbow .capsule-top {
          background: linear-gradient(135deg,#ff7777,#f2d65c,#66d69b,#699dff,#bd77e9);
        }
        .capsule-rainbow .capsule-bottom {
          background: linear-gradient(135deg,#e9a5e9,#8de0e4,#ffe68a);
        }

        .capsule-rotten .capsule-top {
          background: linear-gradient(135deg,#667344,#333b26);
        }
        .capsule-rotten .capsule-bottom {
          background: linear-gradient(135deg,#9a8954,#4c5132);
        }

        .shaking .capsule {
          animation: capsuleShake .12s infinite alternate;
        }

        @keyframes capsuleShake {
          from { transform: rotate(-8deg) translateX(-5px); }
          to { transform: rotate(8deg) translateX(5px); }
        }

        .capsule-is-open .capsule-top {
          transform: translateY(-110px) rotate(-18deg);
        }

        .capsule-is-open .capsule-bottom {
          transform: translateY(110px) rotate(18deg);
        }

        .capsule-is-open .capsule-line { opacity: 0; }

        .capsule-reveal {
          position: absolute;
          z-index: 10;
          animation: characterPop .65s cubic-bezier(.2,.8,.3,1) both;
        }

        @keyframes characterPop {
          0% { opacity: 0; transform: translateY(35px) scale(.2); }
          70% { opacity: 1; transform: translateY(-18px) scale(1.12); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }

        .sparkles {
          position: absolute;
          color: #ffe28a;
          font-size: 30px;
          animation: sparkle .5s infinite alternate;
        }

        @keyframes sparkle {
          to { transform: scale(1.5); opacity: .4; }
        }

        .open-flash {
          position: absolute;
          width: 220px;
          height: 220px;
          border-radius: 50%;
          background: radial-gradient(circle,#fff8c9aa,transparent 70%);
          animation: flash .7s ease-out forwards;
        }

        @keyframes flash {
          from { opacity: 1; transform: scale(.2); }
          to { opacity: 0; transform: scale(1.8); }
        }

        .speech {
          max-width: 520px;
          margin: 0 auto 22px;
          padding: 16px;
          text-align: center;
          background: #242117;
          border: 1px solid #65502b;
          border-radius: 12px;
          color: #f3d98d;
          min-height: 54px;
        }

        .draw-buttons {
          display: flex;
          justify-content: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .draw-button {
          min-width: 190px;
          border: 1px solid #d9b65f;
          border-radius: 12px;
          padding: 15px 25px;
          color: #211a0d;
          background: linear-gradient(135deg,#f5d98c,#c8993f);
          font-weight: 900;
          box-shadow: 0 5px 0 #785a24;
        }

        .draw-button span, .draw-button small { display: block; }
        .draw-button small { margin-top: 5px; }

        .special-button {
          background: linear-gradient(135deg,#fff0bd,#e1b64e);
        }

        .rates {
          max-width: 420px;
          margin: 45px auto 0;
          padding: 20px;
          background: #1b1a16;
          border: 1px solid #3c3424;
          border-radius: 14px;
        }

        .rates h3 { margin-top: 0; color: #e9c66f; }

        .rate-row {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          border-bottom: 1px solid #333027;
          color: #bdb5a3;
        }

        .rate-row b { color: #f5e8c9; }

        .result-area { margin-top: 45px; }
        .result-area h2 { text-align: center; }

        .result-grid, .collection-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill,minmax(145px,1fr));
          gap: 13px;
        }

        .result-card, .collection-card {
          min-width: 0;
          position: relative;
          display: flex;
          align-items: center;
          flex-direction: column;
          justify-content: center;
          gap: 7px;
          min-height: 185px;
          padding: 14px 8px;
          background: #1d1b16;
          border: 1px solid #403725;
          border-radius: 13px;
          text-align: center;
        }

        .result-card small {
          color: #bdb29c;
          font-size: 11px;
        }

        .rarity {
          display: inline-block;
          border-radius: 20px;
          padding: 3px 9px;
          font-size: 10px;
          font-weight: 900;
          background: #555;
          color: white;
        }

        .rarity-N { background: #77766c; }
        .rarity-R { background: #397cbd; }
        .rarity-SR { background: #9453b8; }
        .rarity-SSR {
          background: linear-gradient(90deg,#d8a52e,#f4e69a);
          color: #30210b;
        }

        .collection-card .rarity {
          position: absolute;
          top: 9px;
          left: 9px;
        }

        .collection-card b { font-size: 13px; }
        .collection-card small { color: #8d8575; }

        .filter-row {
          display: flex;
          justify-content: center;
          gap: 8px;
          flex-wrap: wrap;
          margin-bottom: 22px;
        }

        .empty-message {
          grid-column: 1/-1;
          text-align: center;
          color: #aaa18f;
          padding: 40px;
        }

        .mission-list {
          max-width: 700px;
          margin: auto;
          display: grid;
          gap: 12px;
        }

        .mission-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          background: #1e1c17;
          border: 1px solid #49402d;
          border-radius: 12px;
          padding: 17px;
        }

        .mission-info b, .mission-info small { display: block; }
        .mission-info small { color: #d8b95e; margin-top: 7px; }

        .mission-card button {
          flex-shrink: 0;
          border: 0;
          border-radius: 8px;
          padding: 10px 15px;
          background: #e3bd60;
          color: #211a0d;
          font-weight: bold;
        }

        .mission-card button:disabled {
          background: #49463e;
          color: #aaa;
        }

        footer {
          padding: 25px;
          text-align: center;
          color: #746d60;
          border-top: 1px solid #30291b;
        }

        .reset-button {
          background: transparent;
          border: 0;
          color: #766b59;
          font-size: 11px;
          text-decoration: underline;
        }

        /* キャラクター */
        .character-stage {
          position: relative;
          flex: 0 0 auto;
          margin: 0 auto;
        }

        .character-body {
          position: absolute;
          width: 100%;
          height: 100%;
          left: 0;
          top: 0;
        }

        .body-color {
          position: absolute;
          width: 48%;
          height: 57%;
          top: 19%;
          left: 26%;
          border: 2px solid #0003;
          border-radius: 43% 48% 38% 42%;
          box-shadow: inset -5px -6px 0 #0001, inset 4px 4px 0 #ffffff35;
        }

        .body-potato .body-color {
          width: 47%;
          height: 57%;
          border-radius: 44% 50% 39% 42%;
          transform: rotate(-5deg);
        }

        .body-long .body-color {
          width: 31%;
          height: 72%;
          top: 11%;
          left: 34.5%;
          border-radius: 45% 45% 40% 40%;
          transform: rotate(3deg);
        }

        .body-wide .body-color {
          width: 66%;
          height: 43%;
          top: 27%;
          left: 17%;
          border-radius: 48% 48% 43% 43%;
        }

        .body-tall .body-color {
          width: 35%;
          height: 74%;
          top: 10%;
          left: 32.5%;
          border-radius: 45% 45% 35% 35%;
        }

        .body-bumpy .body-color {
          width: 54%;
          height: 58%;
          top: 19%;
          left: 23%;
          border-radius: 38% 52% 44% 48%;
          clip-path: polygon(10% 5%,40% 0,60% 7%,90% 2%,100% 35%,91% 75%,70% 100%,25% 95%,0 65%);
        }

        .body-carrot .body-color {
          width: 40%;
          height: 69%;
          top: 12%;
          left: 30%;
          border-radius: 48% 48% 20% 20%;
          clip-path: polygon(5% 0,95% 0,75% 75%,50% 100%,25% 75%);
        }

        .body-pear .body-color {
          width: 52%;
          height: 62%;
          top: 16%;
          left: 24%;
          border-radius: 48% 48% 40% 40%;
          clip-path: polygon(42% 0,60% 0,70% 20%,94% 47%,100% 72%,80% 96%,50% 100%,20% 96%,0 72%,6% 47%,30% 20%);
        }

        .body-strange .body-color {
          width: 44%;
          height: 60%;
          top: 17%;
          left: 28%;
          border-radius: 35% 55% 42% 50%;
          transform: rotate(8deg);
        }

        .body-round .body-color {
          width: 48%;
          height: 48%;
          top: 24%;
          left: 26%;
          border-radius: 50%;
        }

        .character-face {
          position: absolute;
          z-index: 8;
          left: 0;
          top: 42%;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13%;
          pointer-events: none;
        }

        .eye {
          display: block;
          width: 5px;
          height: 5px;
          background: #17130f;
          border-radius: 50%;
        }

        .mouth {
          position: absolute;
          top: 13px;
          left: 50%;
          transform: translateX(-50%);
          width: 7px;
          height: 4px;
          border-bottom: 2px solid #17130f;
          border-radius: 50%;
        }

        .arm {
          position: absolute;
          z-index: 6;
          width: 2px;
          height: 23%;
          top: 46%;
          background: #211b15;
          border-radius: 5px;
        }

        .arm-left { left: 23%; transform: rotate(25deg); }
        .arm-right { right: 23%; transform: rotate(-25deg); }

        .leg {
          position: absolute;
          z-index: 6;
          width: 2px;
          height: 17%;
          top: 73%;
          background: #211b15;
          border-radius: 5px;
        }

        .leg-left { left: 43%; transform: rotate(8deg); }
        .leg-right { right: 43%; transform: rotate(-8deg); }

        .leaf-detail {
          position: absolute;
          z-index: 5;
          width: 15px;
          height: 9px;
          top: 12%;
          left: 43%;
          background: #5b9a4d;
          border-radius: 100% 0 100% 0;
          transform: rotate(-25deg);
        }

        .deco-1 {
          background-image: radial-gradient(#ffffff55 1px,transparent 1px);
          background-size: 9px 9px;
        }

        .deco-2 {
          background-image: linear-gradient(135deg,transparent 45%,#ffffff25 46%,#ffffff25 52%,transparent 53%);
          background-size: 12px 12px;
        }

        .deco-3 {
          box-shadow: inset -5px -6px 0 #0001, inset 4px 4px 0 #ffffff35, 0 0 0 2px #ffffff18;
        }

        .deco-4 {
          background-image: radial-gradient(#00000018 1px,transparent 1px);
          background-size: 7px 7px;
        }

        .deco-5 {
          background-image: linear-gradient(90deg,#ffffff22 1px,transparent 1px);
          background-size: 8px 8px;
        }

        .deco-6 {
          background-image: linear-gradient(135deg,#ffffff22 25%,transparent 25%,transparent 50%,#ffffff22 50%,#ffffff22 75%,transparent 75%);
          background-size: 12px 12px;
        }

        .deco-7 {
          background-image: radial-gradient(#ffffff35 2px,transparent 2px);
          background-size: 12px 12px;
        }

        @media (max-width: 600px) {
          .topbar { height: 60px; padding: 0 15px; }
          .logo { font-size: 21px; }
          .navigation { gap: 5px; padding: 10px 5px; }
          .navigation button { padding: 10px 11px; font-size: 12px; }
          main { padding: 25px 12px 50px; }
          .capsule-area { height: 250px; }
          .draw-button { min-width: 145px; padding: 13px 12px; }
          .result-grid, .collection-grid {
            grid-template-columns: repeat(2,minmax(0,1fr));
          }
          .mission-card { padding: 13px; }
          .mission-info b { font-size: 13px; }
          .mission-card button { padding: 9px 10px; font-size: 12px; }
        }
      `}</style>
    </div>
  )
}

export default App
