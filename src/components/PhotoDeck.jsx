import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const initialImages = [
  '/images/1.jpeg',
  '/images/2.jpeg',
  '/images/3.jpeg',
  '/images/4.jpeg',
  '/images/5.jpeg',
  '/images/6.jpeg',
  '/images/7.jpeg',
  '/images/8.jpeg',
  '/images/9.jpeg'
]

export default function PhotoDeck() {
  const [cards, setCards] = useState([...initialImages]) 
  
  const handleDragEnd = (event, info) => {
    if (Math.abs(info.offset.x) > 100 || Math.abs(info.offset.y) > 100) {
      setCards((prev) => prev.slice(1))
    }
  }

  return (
    <motion.div 
      className="deck-page"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <h2 className="deck-title">Swipe to explore...</h2>
      
      <div className="deck-container">
        <AnimatePresence>
          {cards.map((src, index) => {
            const isTop = index === 0;
            return (
              <motion.div
                key={src}
                className="deck-card"
                style={{ zIndex: cards.length - index }}
                initial={{ 
                  scale: 0.8, 
                  y: 200, 
                  rotate: (index % 2 === 0 ? 1 : -1) * 15 
                }}
                animate={{ 
                  scale: 1 - index * 0.05, 
                  y: index * 20,
                  rotate: (index % 2 === 0 ? 1 : -1) * (index * 3)
                }}
                exit={{ 
                  x: 400, 
                  y: -200,
                  opacity: 0, 
                  rotate: 45, 
                  transition: { duration: 0.4 } 
                }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
                drag={isTop ? true : false}
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={1}
                onDragEnd={isTop ? handleDragEnd : undefined}
                whileDrag={{ scale: 1.05, cursor: "grabbing" }}
                whileHover={isTop ? { scale: 1.02 } : {}}
              >
                <img 
                  src={src} 
                  alt="Memory"
                  draggable="false"
                  onError={(e) => {
                     e.target.src = 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9IiMzMDIiLz48dGV4dCB4PSI1MCUiIHk9IjUwJSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjUpIiBmb250LWZhbWlseT0ic2Fucy1zZXJpZiIgdGV4dC1hbmNob3I9Im1pZGRsZSIgZHk9Ii4zZW0iPk1pc3Npbmc8L3RleHQ+PC9zdmc+'
                  }}
                />
              </motion.div>
            )
          })}
        </AnimatePresence>
        
        {cards.length === 0 && (
          <motion.div 
            className="empty-deck-msg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p>I cherish every single one. ❤️</p>
            <button className="reset-deck-btn" onClick={() => setCards(initialImages)}>
              Shuffle again
            </button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}
