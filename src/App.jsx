import { useState, useEffect } from 'react'
import GiftBox from './components/GiftBox'
import BirthdaySite from './components/BirthdaySite'
import Confetti from 'react-confetti'

export default function App() {
  const [screen, setScreen] = useState('gift') // 'gift' | 'site'
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () =>
      setWindowSize({ width: window.innerWidth, height: window.innerHeight })
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleOpenGift = () => {
    setScreen('site')
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  return (
    <>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={600}
          colors={['#ff6b9d', '#ffd700', '#ff9ef5', '#fff', '#c084fc', '#f472b6']}
        />
      )}

      {screen === 'gift' && (
        <div className="app-container">
          <GiftBox onOpen={handleOpenGift} />
        </div>
      )}

      {screen === 'site' && <BirthdaySite />}
    </>
  )
}
