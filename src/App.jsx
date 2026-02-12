import React, { useState, useEffect, useRef } from 'react'
import GameWorld from './components/game/GameWorld'
import Character from './components/game/Character'
import GameHUD from './components/game/GameHUD'
import LevelComplete from './components/game/LevelComplete'
import { LEVELS } from './data/levels'

const GRAVITY = 0.6
const JUMP_FORCE = 13
const MOVE_SPEED = 4
const CHAR_WIDTH = 72  // 12 * 6
const CHAR_HEIGHT = 84 // 14 * 6
const GHOST_SIZE = 48  // 8 * 6

// Ghost pixel art (8x8, pixel size 6)
const GHOST_P = 6
const GHOST_COLORS = { E: '#8B45A6', R: '#FF2D78', B: '#2D1B4E' }
const GHOST_SPRITE = [
  '..EEEE..',
  '.EEEEEE.',
  'ERBEERBE',
  'EEEEEEEE',
  '.EEEEEE.',
  '.EEEEEE.',
  '.EE..EE.',
  'E......E',
]

const GhostSVG = () => {
  const rects = []
  GHOST_SPRITE.forEach((row, y) => {
    ;[...row].forEach((ch, x) => {
      if (ch !== '.') {
        rects.push(
          <rect key={`${x}-${y}`} x={x * GHOST_P} y={y * GHOST_P}
            width={GHOST_P} height={GHOST_P} fill={GHOST_COLORS[ch]} />
        )
      }
    })
  })
  return (
    <svg width={8 * GHOST_P} height={8 * GHOST_P}
      viewBox={`0 0 ${8 * GHOST_P} ${8 * GHOST_P}`}
      className="block" style={{ imageRendering: 'pixelated' }}>
      {rects}
    </svg>
  )
}

function App() {
  // Level state
  const [currentLevel, setCurrentLevel] = useState(0)
  const [gameState, setGameState] = useState('menu') // 'menu' | 'playing' | 'levelComplete' | 'gameWon'
  const levelRef = useRef(0)
  const gameStateRef = useRef('menu')

  // Sync refs with React state
  useEffect(() => { levelRef.current = currentLevel }, [currentLevel])
  useEffect(() => { gameStateRef.current = gameState }, [gameState])

  // DOM refs for direct manipulation
  const cloudsRef = useRef(null)
  const hillsRef = useRef(null)
  const worldRef = useRef(null)
  const charRef = useRef(null)
  const enemiesRef = useRef(null)

  // Mutable game state (updated every frame, no React re-render)
  const gameRef = useRef({
    px: 200, py: 0,
    vx: 0, vy: 0,
    facing: 'right',
    grounded: true,
  })
  const keysRef = useRef({ left: false, right: false, jump: false, jumpUsed: false })
  const viewportRef = useRef({ w: window.innerWidth, h: window.innerHeight })
  const collectedRef = useRef(new Set())
  const invincibleRef = useRef(0)
  const enemyStateRef = useRef(LEVELS[0].enemies.map(e => ({ x: e.x1, dir: 1 })))
  const deadEnemiesRef = useRef(new Set())

  // React state (only for UI updates)
  const [charFrame, setCharFrame] = useState(0)
  const [collected, setCollected] = useState(new Set())
  const [popups, setPopups] = useState([])

  const level = LEVELS[currentLevel]

  // Initialize enemy state when level changes
  useEffect(() => {
    const lvl = LEVELS[currentLevel]
    enemyStateRef.current = lvl.enemies.map(e => ({ x: e.x1, dir: 1 }))
    deadEnemiesRef.current = new Set()
  }, [currentLevel])

  // Set background gradient based on level
  useEffect(() => {
    const lvl = LEVELS[currentLevel]
    document.body.style.background = lvl.theme.skyGradient
    document.body.style.backgroundAttachment = 'fixed'
  }, [currentLevel])

  // Reset level
  const resetLevel = (index) => {
    const g = gameRef.current
    g.px = 200; g.py = 0
    g.vx = 0; g.vy = 0
    g.facing = 'right'; g.grounded = true
    collectedRef.current = new Set()
    setCollected(new Set())
    invincibleRef.current = 0
    const keys = keysRef.current
    keys.left = false; keys.right = false
    keys.jump = false; keys.jumpUsed = false
    setPopups([])
    setCurrentLevel(index)
    setGameState('playing')
  }

  const handleStart = () => {
    resetLevel(0)
  }

  const handleNextLevel = () => {
    if (currentLevel < LEVELS.length - 1) {
      resetLevel(currentLevel + 1)
    } else {
      resetLevel(0)
    }
  }

  // Keyboard handlers
  useEffect(() => {
    const onKeyDown = (e) => {
      if (gameStateRef.current !== 'playing') return
      const keys = keysRef.current
      switch (e.code) {
        case 'ArrowLeft': case 'KeyA': keys.left = true; break
        case 'ArrowRight': case 'KeyD': keys.right = true; break
        case 'ArrowUp': case 'KeyW': case 'Space':
          keys.jump = true
          e.preventDefault()
          break
      }
    }
    const onKeyUp = (e) => {
      const keys = keysRef.current
      switch (e.code) {
        case 'ArrowLeft': case 'KeyA': keys.left = false; break
        case 'ArrowRight': case 'KeyD': keys.right = false; break
        case 'ArrowUp': case 'KeyW': case 'Space':
          keys.jump = false
          keys.jumpUsed = false
          break
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  // Resize handler
  useEffect(() => {
    const onResize = () => {
      viewportRef.current = { w: window.innerWidth, h: window.innerHeight }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // Game loop
  useEffect(() => {
    let animId
    let lastWalkToggle = 0
    let lastDanceToggle = 0
    let walkPhase = 0

    const loop = (timestamp) => {
      // Pause when not playing
      if (gameStateRef.current !== 'playing') {
        animId = requestAnimationFrame(loop)
        return
      }

      const lvl = LEVELS[levelRef.current]
      const g = gameRef.current
      const keys = keysRef.current
      const vp = viewportRef.current

      // Horizontal movement
      g.vx = 0
      if (keys.left) { g.vx = -MOVE_SPEED; g.facing = 'left' }
      if (keys.right) { g.vx = MOVE_SPEED; g.facing = 'right' }

      // Jump (one per press)
      if (keys.jump && g.grounded && !keys.jumpUsed) {
        g.vy = JUMP_FORCE
        g.grounded = false
        keys.jumpUsed = true
      }

      // Gravity
      g.vy -= GRAVITY

      // Update position
      g.px += g.vx
      g.py += g.vy

      // Ground collision
      if (g.py <= 0) {
        g.py = 0
        g.vy = 0
        g.grounded = true
      }

      // Platform collision (only when falling)
      if (g.vy <= 0) {
        lvl.platforms.forEach(p => {
          const onX = g.px >= p.x && g.px <= p.x + p.width
          const prevPy = g.py - g.vy
          if (onX && prevPy >= p.y && g.py <= p.y) {
            g.py = p.y
            g.vy = 0
            g.grounded = true
          }
        })
      }

      // World bounds
      g.px = Math.max(20, Math.min(g.px, lvl.worldWidth - 20))

      // Camera follows player (30% from left)
      let camX = g.px - vp.w * 0.3
      camX = Math.max(0, Math.min(camX, lvl.worldWidth - vp.w))

      const groundY = vp.h * 0.75

      // Direct DOM updates (GPU-accelerated, no React re-renders)
      if (cloudsRef.current) {
        cloudsRef.current.style.transform = `translateX(${-camX * 0.15}px)`
      }
      if (hillsRef.current) {
        hillsRef.current.style.transform = `translateX(${-camX * 0.4}px)`
      }
      if (worldRef.current) {
        worldRef.current.style.transform = `translateX(${-camX}px)`
      }
      if (charRef.current) {
        const screenX = g.px - camX - CHAR_WIDTH / 2
        const screenY = groundY - g.py - CHAR_HEIGHT
        const scaleX = g.facing === 'left' ? -1 : 1
        charRef.current.style.transform = `translate(${screenX}px, ${screenY}px) scaleX(${scaleX})`
        charRef.current.style.opacity = (timestamp < invincibleRef.current && Math.floor(timestamp / 100) % 2) ? '0.3' : '1'
      }

      // Update enemies
      const es = enemyStateRef.current
      const dead = deadEnemiesRef.current
      es.forEach((e, i) => {
        if (dead.has(i) || !lvl.enemies[i]) return
        e.x += lvl.enemies[i].speed * e.dir
        if (e.x >= lvl.enemies[i].x2) e.dir = -1
        if (e.x <= lvl.enemies[i].x1) e.dir = 1
      })

      // Position enemies on screen
      if (enemiesRef.current) {
        const children = enemiesRef.current.children
        es.forEach((e, i) => {
          if (children[i]) {
            if (dead.has(i)) {
              children[i].style.display = 'none'
              return
            }
            const sx = e.x - camX - GHOST_SIZE / 2
            const sy = groundY - lvl.enemies[i].y - GHOST_SIZE
            children[i].style.transform = `translate(${sx}px, ${sy}px) scaleX(${e.dir === -1 ? -1 : 1})`
          }
        })
      }

      // Enemy collision (stomp to kill, side = knockback)
      es.forEach((e, i) => {
        if (dead.has(i) || !lvl.enemies[i]) return
        const dx = Math.abs(g.px - e.x)
        const dy = g.py - lvl.enemies[i].y
        if (dx < 35 && Math.abs(dy) < 45) {
          if (g.vy < 0 && dy > 5) {
            // Stomp! Kill enemy
            dead.add(i)
            g.vy = 10
            g.grounded = false
            const popupX = g.px - camX
            const popupY = groundY - g.py - 60
            const id = Date.now() + 100 + i
            setPopups(prev => [...prev, { id, text: lvl.enemies[i].name + ' DEFEATED', x: popupX, y: popupY }])
            setTimeout(() => setPopups(prev => prev.filter(p => p.id !== id)), 1200)
          } else if (timestamp > invincibleRef.current) {
            // Side collision — knockback
            g.vy = 8
            g.px += (g.px > e.x ? 50 : -50)
            g.grounded = false
            invincibleRef.current = timestamp + 1000
          }
        }
      })

      // Character animation (React state, throttled)
      const isWalking = g.vx !== 0 && g.grounded
      const isJumping = !g.grounded

      if (isJumping) {
        if (walkPhase !== 3) { walkPhase = 3; setCharFrame(3) }
      } else if (isWalking) {
        if (timestamp - lastWalkToggle > 180) {
          walkPhase = walkPhase === 1 ? 2 : 1
          setCharFrame(walkPhase)
          lastWalkToggle = timestamp
        }
      } else {
        // Idle dance (tail wag)
        if (timestamp - lastDanceToggle > 500) {
          walkPhase = walkPhase === 4 ? 5 : 4
          setCharFrame(walkPhase)
          lastDanceToggle = timestamp
        }
      }

      // Coin collection
      const cr = collectedRef.current
      lvl.coins.forEach((coin, i) => {
        if (cr.has(i)) return
        const dx = Math.abs(g.px - coin.x)
        const dy = Math.abs(g.py - coin.y)
        if (dx < 35 && dy < 45) {
          cr.add(i)
          setCollected(new Set(cr))
          const popupX = g.px - camX
          const popupY = groundY - g.py - 60
          const id = Date.now() + i
          setPopups((prev) => [...prev, { id, text: coin.skill, x: popupX, y: popupY }])
          setTimeout(() => setPopups((prev) => prev.filter((p) => p.id !== id)), 1200)
        }
      })

      // Flag collision — advance level
      const fdx = Math.abs(g.px - lvl.flag.x)
      const fdy = Math.abs(g.py - lvl.flag.y)
      if (fdx < 40 && fdy < 60) {
        const isLast = levelRef.current >= LEVELS.length - 1
        setGameState(isLast ? 'gameWon' : 'levelComplete')
      }

      animId = requestAnimationFrame(loop)
    }

    animId = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <>
      {/* Game viewport */}
      <div className="fixed inset-0 overflow-hidden">
        <GameWorld
          level={level}
          cloudsRef={cloudsRef}
          hillsRef={hillsRef}
          worldRef={worldRef}
          collected={collected}
        />
      </div>

      {/* Character */}
      <Character ref={charRef} frame={charFrame} />

      {/* Ghost enemies */}
      <div ref={enemiesRef} className="fixed top-0 left-0 z-20 pointer-events-none">
        {level.enemies.map((e, i) => (
          <div key={i} className="absolute pixel-art" style={{ willChange: 'transform' }}>
            <GhostSVG />
            <div className="text-center">
              <span className="font-pixel text-[6px] md:text-[8px]"
                style={{ color: '#FF2D78', textShadow: '0 0 4px rgba(255,45,120,0.5), 1px 1px 0 #000' }}>
                {e.name}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* HUD */}
      <GameHUD
        levelNumber={level.id}
        levelName={level.name}
        collected={collected}
        totalCoins={level.coins.length}
        keysRef={keysRef}
      />

      {/* Coin collection popups */}
      {popups.map((p) => (
        <div
          key={p.id}
          className="fixed z-40 pointer-events-none font-pixel text-[8px] md:text-[10px] text-game-sm float-up"
          style={{ left: p.x, top: p.y, color: '#FF2D78', textShadow: '0 0 5px rgba(255,45,120,0.5), 1px 1px 0 #000' }}
        >
          +{p.text}
        </div>
      ))}

      {/* Level complete / Game won overlay */}
      {(gameState === 'levelComplete' || gameState === 'gameWon') && (
        <LevelComplete
          levelName={level.name}
          coinsCollected={collected.size}
          totalCoins={level.coins.length}
          onNextLevel={handleNextLevel}
          isLastLevel={gameState === 'gameWon'}
        />
      )}

      {/* Start screen */}
      {gameState === 'menu' && (
        <>
          <div className="fixed inset-0 bg-black/60 z-[100]" />
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
            <div className="text-center">
              {/* Title */}
              <h1 className="font-pixel text-2xl md:text-4xl mb-2"
                style={{ color: '#FFE14D', textShadow: '0 0 20px rgba(255,225,77,0.5), 3px 3px 0 #000' }}>
                CODE CAT
              </h1>
              <p className="font-pixel text-[7px] md:text-[9px] mb-8"
                style={{ color: '#FF6B9D', textShadow: '0 0 8px rgba(255,107,157,0.4), 1px 1px 0 #000' }}>
                COLLECT SKILLS. AVOID BUGS.
              </p>

              {/* Start button */}
              <button
                onClick={handleStart}
                className="font-pixel text-[10px] md:text-[14px] px-8 py-4 rounded-sm transition-all hover:brightness-125 active:scale-95 neon-pulse"
                style={{
                  backgroundColor: '#6B3FA0',
                  color: '#FFE14D',
                  border: '4px solid #8B5FC0',
                  boxShadow: '0 0 20px rgba(107,63,160,0.6), 0 0 40px rgba(107,63,160,0.2)',
                  textShadow: '0 0 8px rgba(255,225,77,0.4)',
                }}
              >
                START GAME
              </button>

              {/* Controls hint */}
              <div className="mt-6">
                <p className="font-pixel text-[5px] md:text-[7px]"
                  style={{ color: 'rgba(200,168,233,0.6)', textShadow: '1px 1px 0 #000' }}>
                  ARROWS / WASD = MOVE &nbsp;&nbsp; SPACE = JUMP
                </p>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default App
