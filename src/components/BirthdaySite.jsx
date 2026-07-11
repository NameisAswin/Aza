import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// ─── Constants ───────────────────────────────────────────────────────────────

const IMAGES = [
  { src: '/images/1.jpeg', caption: 'Every moment with you is golden ✨' },
  { src: '/images/2.jpeg', caption: 'My favourite smile in the world 💫' },
  { src: '/images/3.jpeg', caption: 'You make everywhere feel like home 🏡' },
  { src: '/images/4.jpeg', caption: 'Forever grateful for you 💖' },
  { src: '/images/5.jpeg', caption: 'The joy you bring is indescribable 🌸' },
  { src: '/images/6.jpeg', caption: 'My heart, my home, my love 🌙' },
  { src: '/images/7.jpeg', caption: 'Us — always and forever ❤️' },
  { src: '/images/8.jpeg', caption: 'Cherishing every second with you 🌟' },
  { src: '/images/9.jpeg', caption: 'You are my universe 🌌' },
]

const BIRTHDAY = new Date('2026-07-15T00:00:00')

// ─── Countdown Hook ───────────────────────────────────────────────────────────

function useCountdown(target) {
  const [timeLeft, setTimeLeft] = useState({})
  useEffect(() => {
    const calc = () => {
      const now = new Date()
      const diff = target - now
      if (diff <= 0) return setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      setTimeLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [target])
  return timeLeft
}

// ─── Floating Heart (click anywhere) ─────────────────────────────────────────

function ClickHeart({ x, y, id, onDone }) {
  return (
    <motion.div
      className="click-heart"
      style={{ left: x, top: y }}
      initial={{ opacity: 1, scale: 0.5, y: 0 }}
      animate={{ opacity: 0, scale: 1.5, y: -120 }}
      transition={{ duration: 1.5, ease: 'easeOut' }}
      onAnimationComplete={onDone}
    >
      ❤️
    </motion.div>
  )
}

// ─── Shooting Star ────────────────────────────────────────────────────────────

function ShootingStars() {
  return (
    <div className="shooting-stars-container" aria-hidden>
      {[...Array(6)].map((_, i) => (
        <div key={i} className={`shooting-star ss-${i}`} />
      ))}
    </div>
  )
}

// ─── Moon ─────────────────────────────────────────────────────────────────────

function Moon() {
  return (
    <div className="moon-wrapper" aria-hidden>
      <div className="moon">
        <div className="moon-crater c1" />
        <div className="moon-crater c2" />
        <div className="moon-crater c3" />
      </div>
      <div className="moon-glow" />
    </div>
  )
}

// ─── Stars Background ─────────────────────────────────────────────────────────

function StarsBg() {
  const stars = useRef(
    Array.from({ length: 150 }, (_, i) => ({
      id: i,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 2.5 + 0.5,
      delay: Math.random() * 6,
      duration: 2 + Math.random() * 4,
    }))
  )
  return (
    <div className="stars-bg" aria-hidden>
      {stars.current.map((s) => (
        <div
          key={s.id}
          className="star-dot"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

// ─── Floating Hearts (hero bg) ────────────────────────────────────────────────

function FloatingHearts() {
  const hearts = useRef(
    Array.from({ length: 12 }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      size: 1 + Math.random() * 1.5,
      delay: Math.random() * 10,
      duration: 8 + Math.random() * 8,
    }))
  )
  return (
    <div className="floating-hearts-bg" aria-hidden>
      {hearts.current.map((h) => (
        <div
          key={h.id}
          className="float-heart"
          style={{
            left: h.left,
            fontSize: `${h.size}rem`,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  )
}

// ─── Section: Hero ────────────────────────────────────────────────────────────

function HeroSection() {
  const t = useCountdown(BIRTHDAY)
  const isBirthday = t.days === 0 && t.hours === 0 && t.minutes === 0 && t.seconds === 0

  return (
    <section className="section hero-section" id="hero">
      <FloatingHearts />
      <Moon />
      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: 'easeOut' }}
        viewport={{ once: true }}
      >
        <div className="hero-sparkle">✨</div>
        <h1 className="hero-title">Happy Birthday,<br />My Love ❤️</h1>
        <p className="hero-subtitle">July 15 — A day as magical as you</p>

        {isBirthday ? (
          <motion.div
            className="birthday-now"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            🎉 Today is YOUR day! 🎉
          </motion.div>
        ) : (
          <div className="countdown-wrapper">
            <p className="countdown-label">Counting down to your special day</p>
            <div className="countdown-grid">
              {[['days', 'Days'], ['hours', 'Hours'], ['minutes', 'Mins'], ['seconds', 'Secs']].map(
                ([key, label]) => (
                  <div key={key} className="countdown-box">
                    <AnimatePresence mode="wait">
                      <motion.span
                        key={t[key]}
                        className="countdown-num"
                        initial={{ y: -20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        {String(t[key] ?? 0).padStart(2, '0')}
                      </motion.span>
                    </AnimatePresence>
                    <span className="countdown-unit">{label}</span>
                  </div>
                )
              )}
            </div>
          </div>
        )}

        <a href="#memories" className="scroll-cta">
          <span>Scroll for surprises</span>
          <span className="scroll-arrow">↓</span>
        </a>
      </motion.div>
    </section>
  )
}

// ─── Section: Photo Memories (Swipeable Deck) ─────────────────────────────────

function MemoriesSection() {
  const [cards, setCards] = useState([...IMAGES])

  const handleDragEnd = (_, info) => {
    if (Math.abs(info.offset.x) > 80 || Math.abs(info.offset.y) > 80) {
      setCards((prev) => prev.slice(1))
    }
  }

  return (
    <section className="section memories-section" id="memories">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="section-tag">📸 Our Story</span>
        <h2 className="section-title">Moments I Treasure</h2>
        <p className="section-desc">Swipe each photo to relive our beautiful memories</p>
      </motion.div>

      <div className="deck-stage">
        <AnimatePresence>
          {cards.map((card, index) => {
            const isTop = index === 0
            const rotate = index % 2 === 0 ? index * 2.5 : -(index * 2.5)
            return (
              <motion.div
                key={card.src}
                className="polaroid-card"
                style={{ zIndex: cards.length - index }}
                initial={{ scale: 0.8, y: 120, rotate: rotate }}
                animate={{ scale: 1 - index * 0.04, y: index * 14, rotate: rotate }}
                exit={{ x: 600, y: -200, opacity: 0, rotate: 40, transition: { duration: 0.5 } }}
                transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                drag={isTop}
                dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
                dragElastic={0.9}
                onDragEnd={isTop ? handleDragEnd : undefined}
                whileDrag={{ scale: 1.05, cursor: 'grabbing' }}
                whileHover={isTop ? { scale: 1.03, rotate: 0 } : {}}
              >
                <div className="polaroid-img-wrap">
                  <img src={card.src} alt="Memory" draggable={false} />
                </div>
                <p className="polaroid-caption">{card.caption}</p>
              </motion.div>
            )
          })}
        </AnimatePresence>

        {cards.length === 0 && (
          <motion.div
            className="deck-empty"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p>Every memory is precious 💖</p>
            <button className="ghost-btn" onClick={() => setCards([...IMAGES])}>
              ↺ Relive them again
            </button>
          </motion.div>
        )}
      </div>

      <p className="swipe-hint">← Swipe or drag to explore →</p>
    </section>
  )
}

// ─── Section: Birthday Wish ───────────────────────────────────────────────────

function WishSection() {
  return (
    <section className="section wish-section" id="wish">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="section-tag">💌 From my heart</span>
        <h2 className="section-title">My Birthday Wish for You</h2>
      </motion.div>

      <motion.div
        className="wish-card"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: 0.2 }}
      >
        <div className="wish-quote-mark">"</div>
        <p className="wish-text">
          Happy Birthday to the most wonderful person in my life. Every moment with you is a
          beautiful memory, and I am grateful for all the laughter, love, and happiness we share.
          May this year bring you endless joy, success, and unforgettable moments. Thank you for
          being you.
        </p>
        <div className="wish-signature">— With all my love ❤️</div>
      </motion.div>
    </section>
  )
}

// ─── Section: I Love You ──────────────────────────────────────────────────────

const loveWords = ['brighter', 'warmer', 'sweeter', 'more beautiful', 'more meaningful']

function LoveSection() {
  const [wordIdx, setWordIdx] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setWordIdx((p) => (p + 1) % loveWords.length), 2000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="section love-section" id="love">
      <motion.div
        className="love-content"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
      >
        <div className="love-heart-icon">
          <motion.div
            animate={{ scale: [1, 1.15, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            ❤️
          </motion.div>
        </div>
        <h2 className="love-title">I Love You</h2>

        <p className="love-dynamic-text">
          You make my world{' '}
          <AnimatePresence mode="wait">
            <motion.span
              key={wordIdx}
              className="love-word"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              {loveWords[wordIdx]}
            </motion.span>
          </AnimatePresence>
        </p>

        <p className="love-para">
          I love you more than words can express. You make my world brighter, my heart happier,
          and my life more meaningful. No matter where life takes us, you will always hold a
          special place in my heart. ❤️
        </p>
      </motion.div>
    </section>
  )
}

// ─── Section: Interactive (Letter + Music + Click Hearts) ─────────────────────

function InteractiveSection() {
  const [letterOpen, setLetterOpen] = useState(false)

  return (
    <section className="section interactive-section" id="heart">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <span className="section-tag">🔐 A Secret for You</span>
        <h2 className="section-title">Open My Heart</h2>
      </motion.div>

      {/* Love Letter */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.2 }}
        className="letter-wrapper"
      >
        <motion.button
          className="open-heart-btn"
          onClick={() => setLetterOpen((p) => !p)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {letterOpen ? '💌 Close My Heart' : '💌 Open My Heart'}
        </motion.button>

        <AnimatePresence>
          {letterOpen && (
            <motion.div
              className="love-letter"
              initial={{ opacity: 0, height: 0, scale: 0.9 }}
              animate={{ opacity: 1, height: 'auto', scale: 1 }}
              exit={{ opacity: 0, height: 0, scale: 0.9 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            >
              <div className="letter-paper">
                <p className="letter-greeting">Azuttyyy,</p>
                <p>
                  First of all HAPPY BIRTHDAY AZUU..... Ntha parayndenn areella edkkedkke koree 
                  adiyindakeet brekup paranj povuenkilu athrakku ishtanneda ninnaa... Nk ippu
                  dharana illathe oru karyind enganann ninna adyayt parichayappettenn... Pakshe
                  adhyayt kande ippu ormind, Njn anneram sredhikkan karyam inte hair color ernn
                  thalel color adicht orithi sajithnteppero varthanam paranj busl irkknne....
                </p>
                <p>
                  Angana koreee kaynj engano parichayappett thamashakk paranj thodangyee oru
                  niskarapaayente porth dhaa ippo 3 kollam aavanayy.... Ahnn inna propose 
                  cheytheram oru idea indernnilla ith ethra kaalam povunno munnot kondovan pattuonno
                  athalla work avuonno onnu.... Pakshe marakkan pattathe koree memories kond 
                  ingana munnot ponn... valentines day nte ahnnathe heartbeat kooditt ille hug,
                  arts day le adyathe liplock angana last wayanad trip adakkam Ippo 2 kollam 
                  kaynj ingana nikkmbo oru karyam nk orppayy eee bhaadha enna vitt povoolannn....
                  Nk aryaa rand different situatiion vanne alkarann randakdem needs different ahnn
                  athellu kond enne koreeeeee preshnangalum karachilum ellu indayt ind.... vijay
                  superum pournamiyum padathil last parenna pola "chaya indakkan aryathe aal chaya
                  indakknne polann relationship nn oru divasam madhuram kaduppam ellu paakathin
                  aayi vermnnn" athepola nammalu oru divasam settaykolum.......
                   
                </p>
                <p>
                  Oru karyam kooda parayanind — thank you. Thank you for being you.
                  Thank you for choosing me. Thank you for every hug, every laugh, every quiet
                  moment we have shared....
                  once again HAPPY BIRTHDAY MY CUTE AZA 💕
                </p>
                <p className="letter-closing">
                  Yours, forever and always,<br />
                  <span>Your Love 💕</span>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>



      <p className="click-hint">✨ Click anywhere on the page to send hearts flying</p>
    </section>
  )
}

// ─── Section: Final Surprise ──────────────────────────────────────────────────

function FinalSection() {
  return (
    <section className="section final-section" id="final">
      <ShootingStars />
      <motion.div
        className="final-content"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        <div className="final-stars">✨ ⭐ ✨ ⭐ ✨</div>
        <h2 className="final-title">Forever & Always</h2>
        <p className="final-message">
          "Thank you for being part of my story. Happy Birthday, my love.
          <br />
          Forever and always."
        </p>
        <div className="final-hearts">❤️ 💕 ❤️ 💕 ❤️</div>
        <p className="final-date">15 · 07 · 2026</p>
      </motion.div>
    </section>
  )
}

// ─── Main BirthdaySite ────────────────────────────────────────────────────────

export default function BirthdaySite() {
  const [clickHearts, setClickHearts] = useState([])
  const nextId = useRef(0)

  const handlePageClick = useCallback((e) => {
    const id = nextId.current++
    setClickHearts((p) => [...p, { id, x: e.clientX, y: e.clientY }])
  }, [])

  const removeHeart = useCallback((id) => {
    setClickHearts((p) => p.filter((h) => h.id !== id))
  }, [])

  return (
    <div className="birthday-site" onClick={handlePageClick}>
      <StarsBg />

      {/* Click hearts layer */}
      <div className="click-hearts-layer" aria-hidden>
        {clickHearts.map((h) => (
          <ClickHeart key={h.id} id={h.id} x={h.x} y={h.y} onDone={() => removeHeart(h.id)} />
        ))}
      </div>

      <HeroSection />
      <MemoriesSection />
      <WishSection />
      <LoveSection />
      <InteractiveSection />
      <FinalSection />
    </div>
  )
}
