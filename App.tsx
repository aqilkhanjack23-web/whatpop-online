import { useEffect, useState } from 'react'

type Rarity = 'N' | 'R' | 'SR' | 'SSR'
type Shape = 'potato' | 'long' | 'wide' | 'tall' | 'round' | 'carrot' | 'pear' | 'bumpy'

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

const palette = [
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
  'potato','potato','carrot','wide','round','tall','long','long',
  'potato','wide','bumpy','wide','bumpy','bumpy','long','round',
  'round','bumpy','long','wide','wide','long','long','long',
  'potato','round','potato','bumpy','bumpy','potato','round',
  'round','long','round','pear','bumpy','round','wide','round',
  'bumpy','long','pear','potato','round','round','round','pear',
  'bumpy','pear','round','round','round','round','round','round',
  'tall','wide','wide','long','long','bumpy','wide','long',
  'bumpy','potato','round','bumpy','bumpy','long','round',
  'bumpy','tall','long','round','round','pear','bumpy','bumpy',
  'potato'
]

const quotes = [
  '僕を引いたの？運を使う場所そこ！？',
  '金色だよ。まぶしい？',
  '君の運よりオレンジ色！',
  '涙が出る？僕のせいじゃないよ。',
  '赤いけど怒ってないよ。',
  '紫色だけど存在感あるでしょ。',
  '君の反応よりシャキシャキ！',
  '見る目ある？よく見てね。',
  'ほくほくです。君の結果は？',
  '大きく育ったよ！',
  '君よりピーマン！',
  '派手でしょ？',
  '森の王様だよ。',
  '白くても個性派！',
  '粒を数えてみる？',
  '傘はあるけど君の席はないよ。',
  '丸いけど文句ある？',
  '穴は個性だよ。',
  '長いよ。君の待ち時間よりね。',
  '仲間がいっぱい！',
  '君の運も成長するといいね。',
  '葉っぱが自慢！',
  '背筋ピン！',
  '香りが強いよ！',
  '僕は僕だよ。',
  '小さいけどレア！',
  '色が濃いでしょ？',
  '刺激的だよ！',
  '僕の中身は秘密。',
  '今日も元気！',
  '赤くて甘いよ。',
  'みかんだよ。見れば分かるでしょ？',
  'すっぱい顔してるね！',
  '桃です。期待は甘くないね。',
  'なしです。君の運もなし？',
  '紫色がきれいでしょ。',
  '小さいけど頑張ってるよ。',
  '夏の主役だよ！',
  '甘くて丸いよ。',
  '南国生まれ！',
  '長いです。君の待ち時間よりね。',
  'マンゴーだよ！',
  '毛があるよ！',
  '小さくても目立つよ。',
  '青い宝石だよ。',
  '南国育ちです。',
  '森の仲間だよ。',
  'トゲトゲだけど優しいよ。',
  '甘いよ！',
  '上品でしょ？',
  '豆です。豆知識ある？',
  '小さくても元気！',
  '殻があるよ。',
  '秋の味覚！',
  '渋いでしょ？',
  '白くてもレア！',
  '紫色が自慢！',
  '赤いよ！',
  '黄色担当です。',
  '黒くても怖くないよ。',
  '星形だよ！',
  '王様です。君は家来かな？',
  '巨大です！',
  '虹色だよ。君の運は何色？',
  'ダイヤ級だよ！',
  'ミニサイズ！',
  'トゲトゲだよ。',
  'ふわふわです。',
  '長すぎて画面からはみ出そう！',
  'まんまるだよ！',
  'ねじれてるけど個性！',
  '夜の色だよ。',
  '黄金の輝き！',
  '銀色に光るよ。',
  '宇宙から来たよ！',
  '伝説級だよ！',
  '幻を見てるのかな？',
  '僕の名前はまだ秘密。',
  'うわ、僕を引いたの？'
]

const characters: Character[] = names.map((name, id) => ({
  id,
  name,
  color: id === 79 ? '#51483f' : palette[id % palette.length],
  shape: shapes[id] || 'potato',
  rarity:
    id === 1 || id === 79 ? 'SSR' :
    id >= 65 && id <= 78 ? 'SR' :
    id >= 35 ? 'R' : 'N',
  quote: quotes[id] || 'よろしくね！'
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

function CharacterArt({ character, size = 100 }: {
  character: Character
  size?: number
}) {
  const rotten = character.id === 79
  const gold = character.id === 1

  return (
    <div className="character-stage" style={{ width: size, height: size * 1.3 }}>
      <div className={`character-body body-${character.shape}`}>
        <div
          className="body-color"
          style={{
            background: gold
              ? 'linear-gradient(135deg,#fff3a0,#f5c400,#b87900)'
              : rotten
              ? 'radial-gradient(circle at 25% 30%,#82a33b 0 8%,transparent 9%),radial-gradient(circle at 70% 65%,#263b20 0 9%,transparent 10%),#51483f'
              : character.color,
            boxShadow: gold ? '0 0 18px #ffd700' : rotten ? '0 0 12px #72933a' : undefined
          }}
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
      {(character.id % 4 === 0 || character.id === 2) && <div className="leaf-detail" />}
      {rotten && <div className="rotten-mark">☘</div>}
    </div>
  )
}

type Stage = {
  name: string
  enemyId: number
  bossId: number
  reward: number
  enemyHp: number
  bossHp: number
  background: string
}

const stages: Stage[] = [
  {
    name: 'VEGETABLE FOREST',
    enemyId: 15,
    bossId: 67,
    reward: 60,
    enemyHp: 3,
    bossHp: 8,
    background: 'linear-gradient(#9bd8ad 0 65%,#478b55 65%)'
  },
  {
    name: 'ROTTEN CAVE',
    enemyId: 79,
    bossId: 76,
    reward: 100,
    enemyHp: 4,
    bossHp: 10,
    background: 'linear-gradient(#82749a 0 65%,#43364e 65%)'
  },
  {
    name: 'GOLDEN GARDEN',
    enemyId: 1,
    bossId: 72,
    reward: 160,
    enemyHp: 5,
    bossHp: 12,
    background: 'linear-gradient(#f6d78b 0 65%,#ad8439 65%)'
  }
]

function App() {
  const [save, setSave] = useState<SaveData>(initialSave)
  const [loaded, setLoaded] = useState(false)
  const [page, setPage] = useState<'home' | 'collection' | 'missions' | 'battle'>('home')
  const [lastResults, setLastResults] = useState<Character[]>([])
  const [opening, setOpening] = useState(false)
  const [capsuleOpen, setCapsuleOpen] = useState(false)
  const [previewCharacter, setPreviewCharacter] = useState<Character | null>(null)
  const [capsuleStyle, setCapsuleStyle] = useState('blue')
  const [message, setMessage] = useState('カプセルを開けてキャラを集めよう！')
  const [filter, setFilter] = useState<'ALL' | Rarity>('ALL')

  const [stageIndex, setStageIndex] = useState(0)
  const [battleStarted, setBattleStarted] = useState(false)
  const [playerX, setPlayerX] = useState(12)
  const [playerY, setPlayerY] = useState(0)
  const [playerHp, setPlayerHp] = useState(5)
  const [enemyHp, setEnemyHp] = useState(3)
  const [bossHp, setBossHp] = useState(8)
  const [battleMessage, setBattleMessage] = useState('ステージを選んで冒険に出よう！')
  const [battleWon, setBattleWon] = useState(false)
  const [battleLost, setBattleLost] = useState(false)
  const [attacking, setAttacking] = useState(false)
  const [jumping, setJumping] = useState(false)

  useEffect(() => {
    try {
      const stored = localStorage.getItem('whatpop-save-v1')
      if (stored) {
        const parsed = JSON.parse(stored) as SaveData
        setSave({
          seeds: Number.isFinite(Number(parsed.seeds)) ? Number(parsed.seeds) : 100,
          draws: Number.isFinite(Number(parsed.draws)) ? Number(parsed.draws) : 0,
          owned: Array.isArray(parsed.owned) ? parsed.owned.filter(Number.isInteger) : [],
          claimed: Array.isArray(parsed.claimed) ? parsed.claimed.filter(x => typeof x === 'string') : []
        })
      }
    } catch {
      console.warn('セーブデータを読み込めませんでした')
    } finally {
      setLoaded(true)
    }
  }, [])

  useEffect(() => {
    if (loaded) localStorage.setItem('whatpop-save-v1', JSON.stringify(save))
  }, [save, loaded])

  const ownedCharacters = characters.filter(c => save.owned.includes(c.id))
  const rareCount = ownedCharacters.filter(c => c.rarity === 'SR' || c.rarity === 'SSR').length
  const visibleCharacters = ownedCharacters.filter(c => filter === 'ALL' || c.rarity === filter)
  const activeStage = stages[stageIndex]
  const battleCharacter = ownedCharacters[0] || characters[0]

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
    const alreadyOwned = new Set(save.owned)
    let duplicates = 0

    for (const character of results) {
      if (alreadyOwned.has(character.id)) duplicates++
      else alreadyOwned.add(character.id)
    }

    const special = results.find(c => c.id === 79)
    const golden = results.find(c => c.id === 1)
    const sr = results.find(c => c.rarity === 'SR')
    const featured = special || golden || sr || results[0]

    setPreviewCharacter(featured)
    setCapsuleStyle(
      special ? 'rotten' :
      golden ? 'rainbow' :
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
        else if (duplicates) setMessage(`かぶりが ${duplicates}体！種を ${duplicates * 5}個ゲット！`)
        else setMessage(featured.quote)
      }, 950)
    }, 1200)
  }

  function startBattle(index: number) {
    setStageIndex(index)
    setPlayerX(12)
    setPlayerY(0)
    setPlayerHp(5)
    setEnemyHp(stages[index].enemyHp)
    setBossHp(stages[index].bossHp)
    setBattleStarted(true)
    setBattleWon(false)
    setBattleLost(false)
    setAttacking(false)
    setBattleMessage(`${stages[index].name} に出発！`)
  }

  function move(direction: number) {
    if (!battleStarted || battleWon || battleLost) return
    setPlayerX(x => Math.max(3, Math.min(88, x + direction * 5)))
  }

  function jump() {
    if (!battleStarted || battleWon || battleLost || jumping) return

    setJumping(true)
    setPlayerY(1)

    window.setTimeout(() => {
      setPlayerY(0)
      setJumping(false)
    }, 550)
  }

  function counterAttack() {
    window.setTimeout(() => {
      if (battleWon || battleLost) return

      setPlayerHp(current => {
        const next = Math.max(0, current - 1)

        if (next === 0) {
          setBattleLost(true)
          setBattleMessage('HPがなくなった！もう一度挑戦しよう！')
        } else {
          setBattleMessage('敵の反撃！HPが1減った！')
        }

        return next
      })

      setAttacking(false)
    }, 650)
  }

  function performAttack(damage: number) {
    if (!battleStarted || battleWon || battleLost || attacking) return

    setAttacking(true)

    if (enemyHp > 0) {
      const next = Math.max(0, enemyHp - damage)
      setEnemyHp(next)

      if (next === 0) {
        setBattleMessage('敵をたおした！ボスが現れた！')
        window.setTimeout(() => setAttacking(false), 400)
      } else {
        setBattleMessage(`こうげき！敵に${damage}ダメージ！`)
        counterAttack()
      }
    } else {
      const next = Math.max(0, bossHp - damage)
      setBossHp(next)

      if (next === 0) {
        setBattleWon(true)
        setBattleMessage(`ステージクリア！ 🌱 ${activeStage.reward} Seeds獲得！`)
        setSave(prev => ({ ...prev, seeds: prev.seeds + activeStage.reward }))
        setAttacking(false)
      } else {
        setBattleMessage(`ボスに${damage}ダメージ！`)
        counterAttack()
      }
    }
  }

  function attack() {
    performAttack(1)
  }

  function specialAttack() {
    performAttack(2)
  }

  useEffect(() => {
    if (page !== 'battle' || !battleStarted || battleWon || battleLost) return

    const onKey = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', ' ', 'a', 'd', 'j', 'k'].includes(e.key)) {
        e.preventDefault()
      }

      if (e.key === 'ArrowLeft' || e.key === 'a') move(-1)
      if (e.key === 'ArrowRight' || e.key === 'd') move(1)
      if (e.key === ' ') jump()
      if (e.key === 'j') attack()
      if (e.key === 'k') specialAttack()
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page, battleStarted, battleWon, battleLost, enemyHp, bossHp, jumping, attacking, playerX])

  function resetSave() {
    if (!window.confirm('本当にセーブデータをリセットする？')) return

    setSave(initialSave)
    setLastResults([])
    setPreviewCharacter(null)
    setMessage('データをリセットしました。')
  }

  return (
    <div className="app">
      <header className="topbar">
        <div className="logo">WHAT<span>POP!</span></div>
        <div className="seed-count">🌱 {save.seeds} Seeds</div>
      </header>

      <nav className="navigation">
        <button className={page === 'home' ? 'active' : ''} onClick={() => setPage('home')}>ガチャ</button>
        <button className={page === 'collection' ? 'active' : ''} onClick={() => setPage('collection')}>図鑑 ({save.owned.length}/80)</button>
        <button className={page === 'missions' ? 'active' : ''} onClick={() => setPage('missions')}>ミッション</button>
        <button className={page === 'battle' ? 'active' : ''} onClick={() => setPage('battle')}>⚔ バトル</button>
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
                <span>1回ガチャ</span><small>🌱 10 Seeds</small>
              </button>
              <button className="draw-button special-button" onClick={() => draw(10)} disabled={opening || capsuleOpen}>
                <span>10回ガチャ</span><small>🌱 100 Seeds</small>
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
                <button key={r} className={filter === r ? 'filter-active' : ''} onClick={() => setFilter(r)}>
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
              {visibleCharacters.length === 0 && <p className="empty-message">まだこのレア度のキャラを持っていないよ。</p>}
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
                      <small>報酬：🌱 {m.reward} Seeds</small>
                    </div>
                    <button disabled={!complete || claimed} onClick={() => claimMission(m.id, m.reward)}>
                      {claimed ? '受取済み' : complete ? '受け取る' : '未達成'}
                    </button>
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {page === 'battle' && (
          <section className="battle-page">
            <div className="section-heading">
              <p className="eyebrow">WHATPOP ADVENTURE</p>
              <h1>2D BATTLE MODE</h1>
              <p>キャラと一緒に3つのステージを冒険しよう！</p>
            </div>

            {!battleStarted && (
              <div className="stage-select">
                {stages.map((stage, i) => (
                  <div className="stage-card" key={stage.name}>
                    <div className="stage-preview" style={{ background: stage.background }}>
                      <CharacterArt character={characters[stage.bossId]} size={65} />
                    </div>
                    <h3>{stage.name}</h3>
                    <p>敵：{characters[stage.enemyId].name}</p>
                    <p>ボス：{characters[stage.bossId].name}</p>
                    <p>報酬：🌱 {stage.reward} Seeds</p>
                    <button onClick={() => startBattle(i)}>冒険スタート！</button>
                  </div>
                ))}
              </div>
            )}

            {battleStarted && (
              <>
                <div className="battle-status">
                  <b>{activeStage.name}</b>
                  <span>HP：{'❤️'.repeat(playerHp)}{'♡'.repeat(5 - playerHp)}</span>
                </div>

                <div className="battle-field" style={{ background: activeStage.background }}>
                  <div className="battle-cloud">☁️　　☁️</div>

                  <div
                    className="battle-player"
                    style={{
                      left: `${playerX}%`,
                      bottom: playerY ? '48%' : '10%',
                      transform: `translateX(-50%) ${attacking ? 'scale(1.15)' : ''}`
                    }}
                  >
                    <CharacterArt character={battleCharacter} size={76} />
                  </div>

                  {enemyHp > 0 ? (
                    <div className="battle-enemy">
                      <CharacterArt character={characters[activeStage.enemyId]} size={85} />
                      <b>{characters[activeStage.enemyId].name}</b>
                      <small>HP {enemyHp}</small>
                    </div>
                  ) : (
                    <div className="battle-enemy boss-enemy">
                      <CharacterArt character={characters[activeStage.bossId]} size={105} />
                      <b>{characters[activeStage.bossId].name}</b>
                      <small>HP {bossHp}</small>
                    </div>
                  )}

                  <div className="battle-ground" />
                </div>

                <div className="battle-message">{battleMessage}</div>

                <div className="battle-controls">
                  <button onClick={() => move(-1)} disabled={battleWon || battleLost}>◀ 左</button>
                  <button onClick={jump} disabled={battleWon || battleLost}>⬆ ジャンプ</button>
                  <button onClick={() => move(1)} disabled={battleWon || battleLost}>右 ▶</button>
                  <button className="attack-button" onClick={attack} disabled={attacking || battleWon || battleLost}>👊 攻撃</button>
                  <button className="special-attack" onClick={specialAttack} disabled={attacking || battleWon || battleLost}>⭐ 必殺技</button>
                </div>

                <p className="battle-help">キーボード：← → 移動 ／ Space ジャンプ ／ J 攻撃 ／ K 必殺技</p>

                {(battleWon || battleLost) && (
                  <div className="battle-finish">
                    <h2>{battleWon ? '🎉 STAGE CLEAR!' : 'もう一度チャレンジ！'}</h2>
                    <p>{battleMessage}</p>
                    <button onClick={() => setBattleStarted(false)}>ステージ選択へ戻る</button>
                    {battleLost && (
                      <button onClick={() => startBattle(stageIndex)}>もう一度挑戦！</button>
                    )}
                    {battleWon && stageIndex < 2 && (
                      <button onClick={() => startBattle(stageIndex + 1)}>次のステージへ！</button>
                    )}
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>

      <footer>
        <p>WHATPOP! — Collect them all.</p>
        <button className="reset-button" onClick={resetSave}>セーブデータをリセット</button>
      </footer>

      <style>{`
        * { box-sizing: border-box; }
        body { margin: 0; background: #fff9ed; color: #30251c; font-family: Arial,sans-serif; }
        button { cursor: pointer; font-weight: bold; border: 0; border-radius: 12px; }
        button:disabled { opacity: .45; cursor: not-allowed; }
        .app { min-height: 100vh; }
        .topbar { height: 70px; padding: 0 7%; display:flex; align-items:center; justify-content:space-between; background:#38291f; color:white; }
        .logo { font-size:28px; font-weight:1000; letter-spacing:1px; }
        .logo span { color:#ffc94d; }
        .seed-count { background:#fff4d5; color:#503719; padding:10px 17px; border-radius:30px; font-weight:bold; }
        .navigation { display:flex; justify-content:center; gap:10px; padding:14px; background:#f4e6c9; flex-wrap:wrap; }
        .navigation button { padding:12px 22px; background:#fffaf0; color:#60462e; }
        .navigation button.active { background:#e9a83d; color:#fff; }
        main { max-width:1050px; margin:auto; padding:35px 20px 60px; }
        .section-heading { text-align:center; margin-bottom:28px; }
        .section-heading h1 { font-size:34px; margin:8px 0; }
        .eyebrow { color:#c18b35; font-size:12px; font-weight:bold; letter-spacing:3px; }
        .capsule-area { height:280px; position:relative; display:flex; justify-content:center; align-items:center; }
        .capsule { width:110px; height:170px; position:relative; transition:.3s; }
        .capsule-top,.capsule-bottom { position:absolute; left:0; width:110px; height:88px; border:4px solid #ffffffaa; }
        .capsule-top { top:0; border-radius:60px 60px 15px 15px; background:#65b7e8; }
        .capsule-bottom { bottom:0; border-radius:15px 15px 60px 60px; background:#d9edf9; }
        .capsule-line { position:absolute; top:81px; left:-5px; width:120px; height:9px; background:#fff; border-radius:10px; }
        .capsule-rainbow .capsule-top { background:linear-gradient(90deg,#ff5d5d,#ffcf4b,#70d68a,#5d9cff,#bd72e8); }
        .capsule-rainbow .capsule-bottom { background:linear-gradient(90deg,#fff1a8,#ffb2d7,#a9e7ff); }
        .capsule-gold .capsule-top { background:#edbd38; }
        .capsule-gold .capsule-bottom { background:#fff0a9; }
        .capsule-purple .capsule-top { background:#a77ae2; }
        .capsule-purple .capsule-bottom { background:#e1c8ff; }
        .capsule-rotten .capsule-top { background:#718d40; }
        .capsule-rotten .capsule-bottom { background:#b7c77b; }
        .shaking { animation:shake .12s infinite; }
        @keyframes shake { 0%{transform:rotate(-7deg)} 50%{transform:rotate(7deg)} 100%{transform:rotate(-7deg)} }
        .capsule-reveal { position:absolute; animation:pop .5s ease-out; }
        @keyframes pop { from{transform:scale(.2);opacity:0} to{transform:scale(1);opacity:1} }
        .sparkles { position:absolute; top:20px; color:#e7a42e; font-size:30px; animation:pop .5s infinite alternate; }
        .open-flash { position:absolute; width:240px; height:240px; border-radius:50%; background:#fff6b9aa; }
        .speech,.battle-message { background:#fff; border:2px solid #ead9b7; border-radius:15px; padding:15px; text-align:center; font-weight:bold; margin:12px auto; max-width:600px; }
        .draw-buttons { display:flex; justify-content:center; gap:15px; margin:25px 0; flex-wrap:wrap; }
        .draw-button { background:#e9a83d; color:white; padding:17px 30px; min-width:180px; display:flex; flex-direction:column; gap:5px; }
        .draw-button small { font-size:12px; }
        .special-button { background:#8765bd; }
        .rates { max-width:400px; margin:30px auto; background:white; border-radius:15px; padding:18px 25px; }
        .rates h3 { margin-top:0; }
        .rate-row { display:flex; justify-content:space-between; padding:7px 0; border-bottom:1px solid #eee; }
        .result-grid,.collection-grid { display:grid; grid-template-columns:repeat(auto-fit,minmax(140px,1fr)); gap:14px; }
        .result-card,.collection-card { background:white; border:1px solid #eee0c8; border-radius:15px; padding:14px; text-align:center; display:flex; flex-direction:column; align-items:center; gap:6px; }
        .result-card small { color:#786b5d; font-size:11px; }
        .rarity { padding:4px 9px; border-radius:20px; font-size:11px; font-weight:bold; background:#ddd; }
        .rarity-R { background:#d9eaff; color:#2761a0; }
        .rarity-SR { background:#f0d9ff; color:#873bb0; }
        .rarity-SSR { background:#ffe49b; color:#9b6500; }
        .filter-row { display:flex; justify-content:center; gap:8px; margin-bottom:20px; flex-wrap:wrap; }
        .filter-row button { padding:10px 18px; background:#eee3d0; }
        .filter-row button.filter-active { background:#e9a83d; color:white; }
        .mission-list { max-width:650px; margin:auto; display:grid; gap:12px; }
        .mission-card { background:white; border-radius:14px; padding:17px; display:flex; align-items:center; justify-content:space-between; gap:10px; }
        .mission-info { display:flex; flex-direction:column; gap:6px; }
        .mission-info small { color:#987c5b; }
        .mission-card button,.stage-card button,.battle-finish button { padding:11px 17px; background:#e9a83d; color:white; }
        .empty-message { text-align:center; grid-column:1/-1; padding:40px; }
        .character-stage { position:relative; flex:0 0 auto; margin:0 auto; }
        .character-body { position:absolute; inset:0; }
        .body-color { position:absolute; width:48%; height:57%; top:19%; left:26%; border:2px solid #0003; border-radius:43% 48% 38% 42%; box-shadow:inset -5px -6px 0 #0001,inset 4px 4px 0 #ffffff35; }
        .body-long .body-color { width:31%; height:72%; top:11%; left:34.5%; border-radius:45%; transform:rotate(3deg); }
        .body-wide .body-color { width:66%; height:43%; top:27%; left:17%; border-radius:48%; }
        .body-tall .body-color { width:35%; height:74%; top:10%; left:32.5%; border-radius:45%; }
        .body-bumpy .body-color { clip-path:polygon(10% 5%,40% 0,60% 7%,90% 2%,100% 35%,91% 75%,70% 100%,25% 95%,0 65%); }
        .body-carrot .body-color { width:40%; height:69%; top:12%; left:30%; clip-path:polygon(5% 0,95% 0,75% 75%,50% 100%,25% 75%); }
        .body-pear .body-color { width:52%; height:62%; top:16%; left:24%; clip-path:polygon(42% 0,60% 0,70% 20%,94% 47%,100% 72%,80% 96%,50% 100%,20% 96%,0 72%,6% 47%,30% 20%); }
        .body-round .body-color { width:48%; height:48%; top:24%; left:26%; border-radius:50%; }
        .character-face { position:absolute; z-index:8; left:0; top:42%; width:100%; display:flex; align-items:center; justify-content:center; gap:13%; }
        .eye { width:5px; height:5px; background:#17130f; border-radius:50%; display:block; }
        .mouth { position:absolute; top:13px; left:50%; transform:translateX(-50%); width:7px; height:4px; border-bottom:2px solid #17130f; border-radius:50%; }
        .arm { position:absolute; z-index:6; width:2px; height:23%; top:46%; background:#211b15; border-radius:5px; }
        .arm-left { left:23%; transform:rotate(25deg); }
        .arm-right { right:23%; transform:rotate(-25deg); }
        .leg { position:absolute; z-index:6; width:2px; height:17%; top:73%; background:#211b15; border-radius:5px; }
        .leg-left { left:43%; transform:rotate(8deg); }
        .leg-right { right:43%; transform:rotate(-8deg); }
        .leaf-detail { position:absolute; z-index:5; width:15px; height:9px; top:12%; left:43%; background:#5b9a4d; border-radius:100% 0 100% 0; transform:rotate(-25deg); }
        .rotten-mark { position:absolute; top:20%; right:25%; color:#8bb64a; font-size:14px; }
        .battle-page { max-width:850px; margin:auto; }
        .stage-select { display:grid; grid-template-columns:repeat(3,1fr); gap:15px; }
        .stage-card { background:white; border:1px solid #ead9b7; border-radius:16px; padding:14px; text-align:center; }
        .stage-card h3 { font-size:15px; }
        .stage-card p { font-size:12px; }
        .stage-preview { height:120px; border-radius:12px; display:flex; justify-content:center; align-items:center; overflow:hidden; }
        .battle-status { display:flex; justify-content:space-between; background:white; padding:14px; border-radius:12px; margin-bottom:10px; }
        .battle-field { height:330px; position:relative; overflow:hidden; border-radius:18px; border:4px solid white; box-shadow:0 4px 15px #0002; }
        .battle-cloud { position:absolute; top:20px; left:20%; font-size:28px; }
        .battle-ground { position:absolute; bottom:0; height:10%; width:100%; background:#6c5839; border-top:5px solid #8eae55; }
        .battle-player { position:absolute; z-index:3; transition:left .15s,bottom .15s; }
        .battle-enemy { position:absolute; z-index:2; right:12%; bottom:10%; display:flex; flex-direction:column; align-items:center; font-size:13px; }
        .boss-enemy { transform:scale(1.05); transform-origin:bottom center; }
        .battle-controls { display:flex; justify-content:center; gap:9px; flex-wrap:wrap; margin:18px 0; }
        .battle-controls button { padding:14px 17px; background:#e8dfce; color:#443321; }
        .battle-controls .attack-button { background:#e8784c; color:white; }
        .battle-controls .special-attack { background:#8060bb; color:white; }
        .battle-help { text-align:center; color:#806d55; font-size:12px; }
        .battle-finish { background:white; border:2px solid #e8bd62; border-radius:16px; padding:20px; text-align:center; margin:20px 0; }
        .battle-finish button { margin:5px; }
        footer { text-align:center; padding:25px; background:#38291f; color:#fff; }
        .reset-button { background:#735b4a; color:white; padding:8px 13px; font-size:11px; }
        @media(max-width:600px) {
          .topbar { height:60px; padding:0 15px; }
          .logo { font-size:21px; }
          .navigation { gap:5px; padding:10px 5px; }
          .navigation button { padding:10px 11px; font-size:12px; }
          main { padding:25px 12px 50px; }
          .stage-select { grid-template-columns:1fr; }
          .battle-field { height:270px; }
          .battle-controls button { padding:12px; }
          .result-grid,.collection-grid { grid-template-columns:repeat(2,minmax(0,1fr)); }
        }
      `}</style>
    </div>
  )
}

export default App
