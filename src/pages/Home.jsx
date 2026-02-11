import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../LanguageContext'
import './Home.css'
import photo from '../assets/photo1.jpeg'

const Home = () => {
  const [hearts, setHearts] = useState([])
  const { language } = useLanguage()

  const text = {
    en: {
      badgeLabel: 'Happy Anniversary to my Love',
      celebrating: 'Celebrating 5 Beautiful Years Together',
      date: 'February 12th, 2021',
      scroll: 'Scroll to explore our journey',
    },
    ta: {
      badgeLabel: 'என் காதலனுக்கு இனிய ஆண்டு நாள் வாழ்த்துகள்',
      celebrating: 'அன்புடன் இணைந்து வாழ்ந்த அழகான 5 ஆண்டுகள்',
      date: 'பிப்ரவரி 12, 2021',
      scroll: 'நம் பயணத்தை காண கீழே ஸ்கிரோல் செய்யவும்',
    },
  }[language]

  useEffect(() => {
    // Create floating hearts
    const heartArray = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      size: Math.random() * 20 + 15,
      x1: Math.random() * 100 - 50,
      x2: Math.random() * 100 - 50,
    }))
    setHearts(heartArray)
  }, [])

  return (
    <div className="home-container">
      {/* Floating Hearts Background */}
      <div className="floating-hearts">
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            className="heart"
            initial={{ y: typeof window !== 'undefined' ? window.innerHeight : 800, opacity: 0 }}
            animate={{
              y: -100,
              opacity: [0, 1, 1, 0],
              x: [0, heart.x1, heart.x2],
            }}
            transition={{
              duration: 8,
              delay: heart.delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            style={{
              left: `${heart.left}%`,
              fontSize: `${heart.size}px`,
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="home-content">
        <motion.div
          className="anniversary-badge"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
        >
          <span className="badge-text">5th</span>
          <span className="badge-label">Anniversary</span>
          <p className="badge-label">{text.badgeLabel}</p>
        </motion.div>

        <motion.div
          className="main-image-container"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="image-frame">
            <div className="image-placeholder">
                <img src={photo} alt="Our Wedding" />
            </div>
            <div className="frame-decoration"></div>
          </div>
        </motion.div>

        <motion.div
          className="names-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          <h1 className="name name-first">Selvapriya</h1>
          <div className="hearts-divider">
            <span className="heart-icon">💕</span>
            <span className="heart-icon">💖</span>
            <span className="heart-icon">💗</span>
          </div>
          <h1 className="name name-second">Sarathkumar</h1>
        </motion.div>

        <motion.div
          className="celebration-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <p className="celebration-main">{text.celebrating}</p>
          <p className="celebration-date">{text.date}</p>
          <div className="sparkles">
            <span className="sparkle">✨</span>
            <span className="sparkle">⭐</span>
            <span className="sparkle">✨</span>
            <span className="sparkle">⭐</span>
            <span className="sparkle">✨</span>
          </div>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <p>{text.scroll}</p>
          <div className="scroll-arrow">↓</div>
        </motion.div>
      </div>
    </div>
  )
}

export default Home
