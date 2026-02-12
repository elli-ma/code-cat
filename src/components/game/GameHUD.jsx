import React from 'react'

const GameHUD = ({ levelNumber, levelName, collected, totalCoins, keysRef }) => {
  const count = collected.size

  return (
    <>
      {/* Top bar */}
      <div className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="flex items-center justify-between px-3 md:px-6 py-2 md:py-3">
          {/* Level name */}
          <div className="font-pixel text-[7px] md:text-[10px] whitespace-nowrap"
            style={{ color: '#FF6B9D', textShadow: '1px 1px 0 #000' }}>
            LVL {levelNumber}: {levelName}
          </div>

          {/* Coins counter */}
          <div className="font-pixel text-[7px] md:text-[10px]"
            style={{ color: '#FFE14D', textShadow: '1px 1px 0 #000' }}>
            COINS: {count}/{totalCoins}
          </div>
        </div>
      </div>

      {/* Mobile touch controls */}
      <div className="fixed bottom-4 left-4 right-4 z-50 flex justify-between items-end md:hidden pointer-events-none">
        {/* Direction buttons */}
        <div className="flex gap-2 pointer-events-auto">
          <button
            onTouchStart={(e) => { e.preventDefault(); keysRef.current.left = true }}
            onTouchEnd={() => { keysRef.current.left = false }}
            onContextMenu={(e) => e.preventDefault()}
            className="w-12 h-12 backdrop-blur-sm rounded-lg flex items-center justify-center active:brightness-125 select-none"
            style={{ backgroundColor: 'rgba(61,31,92,0.6)', border: '2px solid rgba(107,63,160,0.6)' }}
          >
            <span className="font-pixel text-white text-sm">&larr;</span>
          </button>
          <button
            onTouchStart={(e) => { e.preventDefault(); keysRef.current.right = true }}
            onTouchEnd={() => { keysRef.current.right = false }}
            onContextMenu={(e) => e.preventDefault()}
            className="w-12 h-12 backdrop-blur-sm rounded-lg flex items-center justify-center active:brightness-125 select-none"
            style={{ backgroundColor: 'rgba(61,31,92,0.6)', border: '2px solid rgba(107,63,160,0.6)' }}
          >
            <span className="font-pixel text-white text-sm">&rarr;</span>
          </button>
        </div>

        {/* Jump button */}
        <button
          onTouchStart={(e) => { e.preventDefault(); keysRef.current.jump = true }}
          onTouchEnd={() => { keysRef.current.jump = false; keysRef.current.jumpUsed = false }}
          onContextMenu={(e) => e.preventDefault()}
          className="w-14 h-14 backdrop-blur-sm rounded-full flex items-center justify-center active:brightness-125 pointer-events-auto select-none"
          style={{ backgroundColor: 'rgba(255,45,120,0.3)', border: '2px solid rgba(255,45,120,0.5)' }}
        >
          <span className="font-pixel text-white text-[8px]">JUMP</span>
        </button>
      </div>
    </>
  )
}

export default GameHUD
