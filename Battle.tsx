
import { useEffect, useRef, useState } from 'react'

type Props = {
  onWin: (reward: number) => void
}

export default function Battle({ onWin }: Props) {
  const [x, setX] = useState(8)
  const [enemyX, setEnemyX] = useState(76)
  const [hp, setHp] = useState(100)
  const [enemyHp, setEnemyHp] = useState(100)
  const [jumping, setJumping] = useState(false)
  const [attack, setAttack] = useState(false)
  const [stage, setStage] = useState(1)
  const [message, setMessage] = useState('敵を倒してステージをクリアしよう！')
  const [finished, setFinished] = useState(false)
  const [won, setWon] = useState(false)

  const keys = useRef<Record<string, boolean>>({})
  const y = useRef(0)
  const velocity = useRef(0)
  const attackCooldown = useRef(0)
  const enemyCooldown = useRef(0)
  const hitCooldown = useRef(0)

  useEffect(() => {
    function down(e: KeyboardEvent) {
      if (['ArrowLeft', 'ArrowRight', ' ', 'z', 'Z'].includes(e.key)) {
        e.preventDefault()
      }
      keys.current[e.key.toLowerCase()] = true
    }

    function up(e: KeyboardEvent) {
      keys.current[e.key.toLowerCase()] = false
    }

    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)

    const timer = window.setInterval(() => {
      if (finished) return

      const k = keys.current

      setX(old => {
        let next = old
        if (k.arrowleft || k.a) next -= 2
        if (k.arrowright || k.d) next += 2
        return Math.max(2, Math.min(88, next))
      })

      if ((k[' '] || k.w || k.arrowup) && y.current === 0) {
        velocity.current = 10
      }

      if (velocity.current !== 0 || y.current > 0) {
        y.current += velocity.current
        velocity.current -= 0.65

        if (y.current <= 0) {
          y.current = 0
          velocity.current = 0
        }
        setJumping(y.current > 0)
      }

      if (k.z && attackCooldown.current <= 0) {
        attackCooldown.current = 12
        setAttack(true)

        setEnemyHp(old => {
          const distance = Math.abs(x - enemyX)
          if (distance < 25 && y.current < 15) {
            const next = Math.max(0, old - (stage === 3 ? 8 : 20))
            if (next === 0) {
              setMessage('VICTORY!! ステージクリア！')
              setFinished(true)
              setWon(true)
              onWin(stage * 100)
            } else {
              setMessage('ヒット！敵にダメージ！')
            }
            return next
          }
          setMessage('攻撃が届かなかった！')
          return old
        })
      }

      if (attackCooldown.current > 0) attackCooldown.current--
      if (attackCooldown.current === 0) setAttack(false)

      if (enemyCooldown.current > 0) enemyCooldown.current--
      if (hitCooldown.current > 0) hitCooldown.current--

      setEnemyX(old => {
        const distance = Math.abs(old - x)
        if (distance > 17) {
          return old + (x > old ? 0.35 : -0.35)
        }
        return old
      })

      if (Math.abs(enemyX - x) < 17 && enemyCooldown.current <= 0) {
        enemyCooldown.current = 35
        if (hitCooldown.current <= 0 && y.current < 8) {
          hitCooldown.current = 35
          setHp(old => {
            const next = Math.max(0, old - 10)
            if (next === 0) {
              setMessage('GAME OVER! もう一度挑戦しよう！')
              setFinished(true)
            }
            return next
          })
        }
      }
    }, 50)

    return () => {
      window.clearInterval(timer)
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [x, enemyX, stage, finished, onWin])

  function nextStage() {
    if (stage >= 3) {
      setMessage('全ステージクリア！！')
      setFinished(true)
      return
    }
    setStage(old => old + 1)
    setX(8)
    setEnemyX(76)
    setHp(100)
    setEnemyHp(100)
    setFinished(false)
    setWon(false)
    setMessage('次のステージへ進もう！')
    y.current = 0
    velocity.current = 0
    enemyCooldown.current = 0
    hitCooldown.current = 0
  }

  function restart() {
    setX(8)
    setEnemyX(76)
    setHp(100)
    setEnemyHp(100)
    setFinished(false)
    setWon(false)
    setMessage('もう一度チャレンジ！')
    y.current = 0
    velocity.current = 0
    enemyCooldown.current = 0
    hitCooldown.current = 0
  }

  const enemy = stage === 1 ? '🟢' : stage === 2 ? '🧟' : '🎃'
  const stageName = stage === 1 ? 'POTATO FIELD' : stage === 2 ? 'ROTTEN CAVE' : 'GOLDEN CASTLE'

  return (
    <section style={{ color: 'white', maxWidth: 850, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 18 }}>
        <p style={{ color: '#e6bd55', letterSpacing: 3 }}>WHATPOP! BATTLE</p>
        <h1 style={{ fontSize: 30 }}>{stageName}</h1>
        <p>ステージ {stage} / 3</p>
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        <div style={{ flex: 1 }}>
          <b>🥔 PLAYER HP {hp}/100</b>
          <div style={{ height: 12, background: '#444', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ width: `${hp}%`, height: '100%', background: '#55d477' }} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <b>👾 ENEMY HP {enemyHp}/100</b>
          <div style={{ height: 12, background: '#444', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ width: `${enemyHp}%`, height: '100%', background: '#ed5757' }} />
          </div>
        </div>
      </div>

      <div style={{
        height: 320,
        position: 'relative',
        overflow: 'hidden',
        border: '3px solid #d8ad4b',
        borderRadius: 16,
        background: stage === 1
          ? 'linear-gradient(#79c8ed 0%, #c8e9f3 68%, #78b65b 68%)'
          : stage === 2
            ? 'linear-gradient(#332e50 0%, #66517a 68%, #594b3e 68%)'
            : 'linear-gradient(#e5a83e 0%, #f6d98c 68%, #8e713c 68%)'
      }}>
        <div style={{ position: 'absolute', top: 15, left: 18, fontSize: 28 }}>☁️</div>
        <div style={{ position: 'absolute', top: 48, right: 30, fontSize: 35 }}>☁️</div>
        <div style={{ position: 'absolute', bottom: 82, left: 0, right: 0, height: 8, background: '#4d793d' }} />
        <div style={{ position: 'absolute', bottom: 45, left: '25%', width: '20%', height: 18, background: '#987044', borderRadius: 5 }} />
        <div style={{ position: 'absolute', bottom: 45, right: '15%', width: '18%', height: 18, background: '#987044', borderRadius: 5 }} />

        <div style={{
          position: 'absolute',
          left: `${x}%`,
          bottom: 85 + y.current,
          fontSize: 48,
          transition: 'left 0.05s linear',
          transform: attack ? 'rotate(-15deg) scale(1.15)' : 'none'
        }}>🥔</div>

        <div style={{
          position: 'absolute',
          left: `${enemyX}%`,
          bottom: 85,
          fontSize: stage === 3 ? 58 : 48,
          transition: 'left 0.05s linear'
        }}>{enemy}</div>

        {attack && (
          <div style={{ position: 'absolute', left: `${Math.min(x + 8, 85)}%`, bottom: 135, fontSize: 32 }}>
            💥
          </div>
        )}

        {finished && (
          <div style={{
            position: 'absolute', inset: 0, background: '#000b',
            display: 'flex', flexDirection: 'column',
            justifyContent: 'center', alignItems: 'center',
            textAlign: 'center'
          }}>
            <h1 style={{ color: won ? '#ffd65c' : '#ff7777', fontSize: 34 }}>
              {won ? 'VICTORY!' : 'GAME OVER'}
            </h1>
            <p>{message}</p>
            {won && stage < 3 && <button onClick={nextStage}>次のステージへ</button>}
            {won && stage === 3 && <button onClick={restart}>もう一度遊ぶ</button>}
            {!won && <button onClick={restart}>再挑戦</button>}
          </div>
        )}
      </div>

      <p style={{ textAlign: 'center', color: '#e6bd55', minHeight: 28 }}>{message}</p>

      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onPointerDown={() => keys.current.arrowleft = true} onPointerUp={() => keys.current.arrowleft = false} onPointerLeave={() => keys.current.arrowleft = false}>◀</button>
          <button onPointerDown={() => keys.current.arrowright = true} onPointerUp={() => keys.current.arrowright = false} onPointerLeave={() => keys.current.arrowright = false}>▶</button>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <button onPointerDown={() => keys.current[' '] = true} onPointerUp={() => keys.current[' '] = false} onPointerLeave={() => keys.current[' '] = false}>ジャンプ</button>
          <button onPointerDown={() => keys.current.z = true} onPointerUp={() => keys.current.z = false} onPointerLeave={() => keys.current.z = false}>⚔️ 攻撃</button>
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: 13, color: '#aaa' }}>
        キーボード：← → 移動 / Space ジャンプ / Z 攻撃
      </p>
    </section>
  )
}
