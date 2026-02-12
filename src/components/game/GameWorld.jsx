import React from 'react'

/* ════════════════════════════════════════════════
   DECORATION DATA
   ════════════════════════════════════════════════ */

const starData = [
  { x: 80, y: '5%', s: 3, d: 0 }, { x: 200, y: '12%', s: 2, d: 0.5 },
  { x: 350, y: '3%', s: 4, d: 1.2 }, { x: 520, y: '15%', s: 2, d: 0.3 },
  { x: 700, y: '8%', s: 3, d: 2.1 }, { x: 900, y: '18%', s: 2, d: 0.8 },
  { x: 1100, y: '6%', s: 3, d: 1.5 }, { x: 1300, y: '11%', s: 2, d: 0.2 },
  { x: 1500, y: '4%', s: 4, d: 1.8 }, { x: 1700, y: '14%', s: 2, d: 0.6 },
  { x: 1900, y: '7%', s: 3, d: 2.5 }, { x: 2150, y: '16%', s: 2, d: 1.1 },
  { x: 2400, y: '3%', s: 3, d: 0.4 }, { x: 2600, y: '10%', s: 2, d: 1.9 },
  { x: 2800, y: '5%', s: 4, d: 0.7 }, { x: 3000, y: '13%', s: 2, d: 2.3 },
  { x: 3250, y: '8%', s: 3, d: 1.0 }, { x: 3500, y: '17%', s: 2, d: 0.1 },
  { x: 3750, y: '6%', s: 3, d: 1.6 }, { x: 4000, y: '11%', s: 2, d: 2.0 },
  { x: 4250, y: '4%', s: 4, d: 0.9 }, { x: 4500, y: '15%', s: 2, d: 1.3 },
  { x: 4750, y: '7%', s: 3, d: 2.2 }, { x: 5000, y: '12%', s: 2, d: 0.5 },
]

const bgBuildingData = [
  { x: -30, w: 100, h: 180 }, { x: 100, w: 70, h: 130 },
  { x: 200, w: 120, h: 200 }, { x: 380, w: 80, h: 150 },
  { x: 500, w: 110, h: 220 }, { x: 660, w: 90, h: 160 },
  { x: 800, w: 130, h: 190 }, { x: 980, w: 75, h: 140 },
  { x: 1100, w: 100, h: 210 }, { x: 1250, w: 85, h: 170 },
  { x: 1400, w: 120, h: 230 }, { x: 1560, w: 70, h: 145 },
  { x: 1680, w: 110, h: 185 }, { x: 1830, w: 90, h: 200 },
  { x: 1960, w: 100, h: 155 }, { x: 2100, w: 130, h: 220 },
  { x: 2280, w: 80, h: 170 },
]

/* ════════════════════════════════════════════════
   SMALL COMPONENTS
   ════════════════════════════════════════════════ */

const Star = ({ x, y, s, d }) => (
  <div
    className="absolute twinkle"
    style={{
      left: x, top: y,
      width: s * 2, height: s * 2,
      animationDelay: `${d}s`,
      '--duration': `${2 + d}s`,
    }}
  >
    <div className="absolute bg-white rounded-full"
      style={{
        width: s, height: s,
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        boxShadow: `0 0 ${s * 2}px rgba(255,255,255,0.5)`,
      }}
    />
  </div>
)

const BgBuilding = ({ x, w, h, color }) => {
  const rows = Math.floor(h / 28)
  const cols = Math.floor(w / 18)
  return (
    <div className="absolute" style={{ left: x, bottom: 0, width: w, height: h, backgroundColor: color }}>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const hash = (x * 7 + r * 13 + c * 17) % 10
          if (hash < 4) return null
          return (
            <div key={`${r}-${c}`} className="absolute"
              style={{
                left: 6 + c * 18, top: 8 + r * 28,
                width: 6, height: 8,
                backgroundColor: hash % 2 === 0 ? '#FFE082' : '#80DEEA',
                opacity: 0.4 + (hash % 3) * 0.1,
              }}
            />
          )
        })
      )}
    </div>
  )
}

const StreetLamp = ({ x, glowColor }) => (
  <div className="absolute" style={{ left: x, bottom: '25%' }}>
    <div style={{ width: 6, height: 80 }} className="bg-gray-500 mx-auto" />
    <div className="absolute -top-1 left-1/2 -translate-x-1/2"
      style={{ width: 20, height: 8, backgroundColor: '#6B7280', borderRadius: '2px 2px 0 0' }} />
    <div className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full"
      style={{ width: 40, height: 40, background: `radial-gradient(circle, ${glowColor} 0%, transparent 70%)` }}
    />
  </div>
)

const SkillCoin = ({ coin, theme }) => (
  <div className="absolute coin-spin" style={{ left: coin.x - 16, bottom: `calc(25% + ${coin.y}px)` }}>
    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-[3px] flex items-center justify-center"
      style={{ backgroundColor: theme.coinBg, borderColor: theme.coinBorder, boxShadow: `0 0 12px ${theme.coinGlow}` }}>
      <span className="font-pixel text-[5px] md:text-[7px]" style={{ color: '#fff' }}>$</span>
    </div>
    <div className="text-center mt-0.5">
      <span className="font-pixel text-[5px] md:text-[7px] whitespace-nowrap"
        style={{ color: theme.coinTextColor, textShadow: `0 0 5px ${theme.coinGlow}, 1px 1px 0 #000` }}>
        {coin.skill}
      </span>
    </div>
  </div>
)

const PlatformBlock = ({ platform, theme }) => (
  <div className="absolute" style={{ left: platform.x, bottom: `calc(25% + ${platform.y}px)`, width: platform.width }}>
    <div style={{
      width: '100%', height: 18, backgroundColor: theme.platformBg,
      border: `3px solid ${theme.platformBorder}`, borderRadius: 4,
      boxShadow: `0 2px 12px ${theme.platformGlow}, 0 0 6px ${theme.platformGlow}`,
    }} />
  </div>
)

const Flag = ({ x, theme }) => (
  <div className="absolute" style={{ left: x, bottom: '25%' }}>
    {/* Pole */}
    <div style={{ width: 6, height: 100, backgroundColor: '#C0C0C0' }} className="mx-auto" />
    {/* Flag */}
    <div className="absolute top-0 left-[6px] flag-wave"
      style={{
        width: 40, height: 28,
        backgroundColor: theme.accentColor,
        boxShadow: `0 0 15px ${theme.accentGlow}`,
        borderRadius: '0 4px 4px 0',
      }}
    >
      <span className="font-pixel text-[5px] text-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        GO!
      </span>
    </div>
    {/* Ball top */}
    <div className="absolute -top-1 left-1/2 -translate-x-1/2"
      style={{
        width: 10, height: 10, borderRadius: '50%',
        backgroundColor: theme.accentColor,
        boxShadow: `0 0 8px ${theme.accentGlow}`,
      }}
    />
  </div>
)

const StartZone = ({ level }) => (
  <div className="absolute top-0 h-full" style={{ left: 0, width: 800 }}>
    <div className="absolute left-[12%] md:left-[18%] top-[20%] md:top-[22%]">
      <h1 className="font-pixel text-lg md:text-3xl"
        style={{ color: level.theme.accentColor, textShadow: `0 0 10px ${level.theme.accentGlow}, 2px 2px 0 #000` }}>
        {level.startText.title}
      </h1>
      <p className="font-pixel text-[8px] md:text-[12px] mt-2"
        style={{ color: '#FFE14D', textShadow: '0 0 8px rgba(255,225,77,0.4), 1px 1px 0 #000' }}>
        {level.startText.subtitle}
      </p>
    </div>
    <div className="absolute left-[55%] md:left-[60%] bottom-[32%] scroll-hint">
      <p className="font-pixel text-white text-[6px] md:text-[8px] text-game-sm text-center">
        USE ARROWS<br />TO MOVE
      </p>
      <p className="font-pixel text-[5px] md:text-[7px] text-center mt-1"
        style={{ color: '#FFE14D', textShadow: '1px 1px 0 #000' }}>
        {level.startText.hint}
      </p>
    </div>
  </div>
)

/* ════════════════════════════════════════════════
   MAIN GAME WORLD
   ════════════════════════════════════════════════ */

const GameWorld = ({ level, cloudsRef, hillsRef, worldRef, collected }) => {
  const { theme, worldWidth, coins, platforms, flag } = level

  const lampPositions = Array.from({ length: level.lampCount }, (_, i) =>
    Math.round(((i + 1) / (level.lampCount + 1)) * worldWidth)
  )

  return (
    <div className="absolute inset-0" style={{ background: theme.skyGradient }}>
      {/* Crescent Moon */}
      <div className="absolute top-[6%] right-[12%]">
        <div style={{
          width: 60, height: 60, borderRadius: '50%',
          backgroundColor: '#FFF9C4',
          boxShadow: '0 0 20px rgba(255,249,196,0.4), 0 0 60px rgba(255,249,196,0.15)',
          position: 'relative',
        }}>
          <div style={{
            position: 'absolute', top: -5, left: 12,
            width: 45, height: 45, borderRadius: '50%',
            backgroundColor: '#0A0A1E',
          }} />
        </div>
      </div>

      {/* Stars — parallax 0.15x */}
      <div ref={cloudsRef} className="absolute inset-0" style={{ willChange: 'transform' }}>
        {starData.map((s, i) => <Star key={i} {...s} />)}
      </div>

      {/* City skyline — parallax 0.4x */}
      <div ref={hillsRef} className="absolute bottom-[25%] left-0 right-0 h-[35%]" style={{ willChange: 'transform' }}>
        {bgBuildingData.map((b, i) => <BgBuilding key={i} {...b} color={theme.buildingColor} />)}
      </div>

      {/* World content — 1:1 */}
      <div ref={worldRef} className="absolute inset-0" style={{ willChange: 'transform' }}>
        <div style={{ width: worldWidth }} className="h-full relative">
          {/* Ground */}
          <div className="absolute bottom-0 left-0 h-[25%]" style={{ width: worldWidth }}>
            <div style={{ width: '100%', height: 3, backgroundColor: theme.groundEdgeColor }} />
            <div style={{ width: '100%', height: '100%', backgroundColor: theme.groundColor }} />
          </div>

          {/* Street lamps */}
          {lampPositions.map((x) => <StreetLamp key={x} x={x} glowColor={theme.lampGlowColor} />)}

          {/* Platforms */}
          {platforms.map((p, i) => <PlatformBlock key={i} platform={p} theme={theme} />)}

          {/* Skill Coins */}
          {coins.map((coin, i) => (
            !collected.has(i) && <SkillCoin key={i} coin={coin} theme={theme} />
          ))}

          {/* Flag */}
          <Flag x={flag.x} theme={theme} />

          {/* Start Zone */}
          <StartZone level={level} />
        </div>
      </div>
    </div>
  )
}

export default GameWorld
