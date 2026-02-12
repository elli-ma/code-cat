import React from 'react'

const LevelComplete = ({ levelName, coinsCollected, totalCoins, onNextLevel, isLastLevel }) => (
  <>
    <div className="fixed inset-0 bg-black/70 z-[100]" />
    <div className="fixed inset-0 z-[101] flex items-center justify-center p-4">
      <div className="w-full max-w-sm overflow-hidden rounded-lg"
        style={{
          backgroundColor: '#0D0820',
          border: '6px solid #3D1F5C',
          boxShadow: '0 0 30px rgba(107,63,160,0.5), inset 0 0 20px rgba(107,63,160,0.1)',
        }}>
        {/* Title bar */}
        <div className="px-3 py-2 flex items-center justify-center"
          style={{ backgroundColor: '#3D1F5C', borderBottom: '2px solid #6B3FA0' }}>
          <span className="font-pixel text-[7px] md:text-[9px]" style={{ color: '#FF6B9D' }}>
            {isLastLevel ? 'GAME_WIN.exe' : 'LEVEL_COMPLETE.exe'}
          </span>
        </div>

        {/* Content */}
        <div className="p-6 md:p-8 relative">
          {/* Scanlines */}
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{ background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)' }}
          />
          <div className="relative z-10 text-center">
            <h2 className="font-pixel text-[10px] md:text-[14px] mb-2"
              style={{ color: '#FFE14D', textShadow: '0 0 10px rgba(255,225,77,0.4)' }}>
              {isLastLevel ? 'YOU WIN!' : 'LEVEL COMPLETE!'}
            </h2>
            <p className="font-pixel text-[7px] md:text-[9px] mb-6"
              style={{ color: '#FF6B9D', textShadow: '0 0 5px rgba(255,107,157,0.3)' }}>
              {levelName}
            </p>

            {/* Stats */}
            <div className="flex flex-col gap-2 mb-6">
              <div className="flex items-center justify-between px-4 py-2 rounded-sm"
                style={{ backgroundColor: '#1E1040', border: '2px solid #6B3FA0' }}>
                <span className="font-pixel text-[6px] md:text-[8px]" style={{ color: 'rgba(200,168,233,0.7)' }}>
                  COINS
                </span>
                <span className="font-pixel text-[7px] md:text-[9px]" style={{ color: '#FFE14D' }}>
                  {coinsCollected}/{totalCoins}
                </span>
              </div>
            </div>

            {/* Button */}
            <button
              onClick={onNextLevel}
              className="font-pixel text-[8px] md:text-[10px] px-6 py-3 rounded-sm transition-all hover:brightness-125 active:scale-95"
              style={{
                backgroundColor: '#6B3FA0',
                color: '#FFE14D',
                border: '3px solid #8B5FC0',
                boxShadow: '0 0 15px rgba(107,63,160,0.5)',
                textShadow: '0 0 5px rgba(255,225,77,0.3)',
              }}
            >
              {isLastLevel ? 'PLAY AGAIN' : 'NEXT LEVEL →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  </>
)

export default LevelComplete
