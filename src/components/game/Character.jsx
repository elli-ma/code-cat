import React from 'react'

const P = 6 // pixel size

const COLORS = {
  O: '#3D1F5C', // dark purple outline
  P: '#F5A0D0', // pink body
  L: '#B07FD0', // lavender shading
  G: '#7FE880', // green (eyes, inner ears)
  D: '#2D1B4E', // darkest purple (pupils, nose)
  W: '#FFBDE6', // light pink (belly)
}

// 12px wide x 14px tall — simple front-facing pink cat
const IDLE = [
  '..OO....OO..',
  '.OGGO..OGGO.',
  '.OPPO..OPPO.',
  '..OPPPPPPO..',
  '.OPPPPPPPPO.',
  '.OPGGPPGGPO.',
  '.OPPPDDPPPO.',
  '..OPPPPPPO..',
  '..OLPPPPLO..',
  '.OLPPWWPPLO.',
  '.OLPPPPPPLO.',
  '..OLLLLLLO..',
  '..OPP..PPO..',
  '..OPP..PPO..',
]

const WALK1 = [
  '..OO....OO..',
  '.OGGO..OGGO.',
  '.OPPO..OPPO.',
  '..OPPPPPPO..',
  '.OPPPPPPPPO.',
  '.OPGGPPGGPO.',
  '.OPPPDDPPPO.',
  '..OPPPPPPO..',
  '..OLPPPPLO..',
  '.OLPPWWPPLO.',
  '.OLPPPPPPLO.',
  '..OLLLLLLO..',
  '.OPP....PPO.',
  '.OPP....PPO.',
]

const WALK2 = [
  '..OO....OO..',
  '.OGGO..OGGO.',
  '.OPPO..OPPO.',
  '..OPPPPPPO..',
  '.OPPPPPPPPO.',
  '.OPGGPPGGPO.',
  '.OPPPDDPPPO.',
  '..OPPPPPPO..',
  '..OLPPPPLO..',
  '.OLPPWWPPLO.',
  '.OLPPPPPPLO.',
  '..OLLLLLLO..',
  '...OPPPPPO..',
  '...OPPPPPO..',
]

const JUMP = [
  '..OO....OO..',
  '.OGGO..OGGO.',
  '.OPPO..OPPO.',
  '..OPPPPPPO..',
  '.OPPPPPPPPO.',
  '.OPGGPPGGPO.',
  '.OPPPDDPPPO.',
  '..OPPPPPPO..',
  '..OLPPPPLO..',
  '.OLPPWWPPLO.',
  '.OLPPPPPPLO.',
  '..OLLLLLLO..',
  '..OPPPPPPO..',
  '............',
]

// Dance frames (tail wag — tail peeks out on alternating sides)
const DANCE1 = [
  '..OO....OO..',
  '.OGGO..OGGO.',
  '.OPPO..OPPO.',
  '..OPPPPPPO..',
  '.OPPPPPPPPO.',
  '.OPGGPPGGPO.',
  '.OPPPDDPPPO.',
  '..OPPPPPPO..',
  '..OLPPPPLO..',
  '.OLPPWWPPLO.',
  '.OLPPPPPPLOP',
  '..OLLLLLLO..',
  '..OPP..PPO..',
  '..OPP..PPO..',
]

const DANCE2 = [
  '..OO....OO..',
  '.OGGO..OGGO.',
  '.OPPO..OPPO.',
  '..OPPPPPPO..',
  '.OPPPPPPPPO.',
  '.OPGGPPGGPO.',
  '.OPPPDDPPPO.',
  '..OPPPPPPO..',
  '..OLPPPPLO..',
  '.OLPPWWPPLO.',
  'POLPPPPPPLO.',
  '..OLLLLLLO..',
  '..OPP..PPO..',
  '..OPP..PPO..',
]

const FRAMES = [IDLE, WALK1, WALK2, JUMP, DANCE1, DANCE2]

const renderFrame = (frame) => {
  const rects = []
  frame.forEach((row, y) => {
    ;[...row].forEach((ch, x) => {
      if (ch !== '.') {
        rects.push(
          <rect
            key={`${x}-${y}`}
            x={x * P}
            y={y * P}
            width={P}
            height={P}
            fill={COLORS[ch]}
          />
        )
      }
    })
  })
  return (
    <svg
      width={12 * P}
      height={14 * P}
      viewBox={`0 0 ${12 * P} ${14 * P}`}
      className="block"
      style={{ imageRendering: 'pixelated' }}
    >
      {rects}
    </svg>
  )
}

const Character = React.forwardRef(({ frame = 0 }, ref) => (
  <div
    ref={ref}
    className="fixed top-0 left-0 z-30 pointer-events-none pixel-art"
    style={{ willChange: 'transform' }}
  >
    {renderFrame(FRAMES[frame])}
  </div>
))

Character.displayName = 'Character'

export default Character
