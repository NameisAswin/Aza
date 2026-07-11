import { motion } from 'framer-motion'

export default function GiftBox({ onOpen }) {
  return (
    <motion.div
      className="gift-wrapper"
      onClick={onOpen}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.h1
        className="hint"
        animate={{ y: [0, -10, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
      >
        Tap the gift! 🎁
      </motion.h1>

      <div className="gift">
        <div className="gift-top">
          <div className="bow" />
        </div>
        <div className="gift-box">
          <div className="ribbon-v" />
          <div className="ribbon-h" />
        </div>
        <div className="gift-glow" />
      </div>

      <p className="gift-open-hint">click to reveal</p>
    </motion.div>
  )
}
