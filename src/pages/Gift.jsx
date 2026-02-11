import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLanguage } from '../LanguageContext'
import './Gift.css'

const Gift = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [showBracelet, setShowBracelet] = useState(false)
  const { language } = useLanguage()

  const text = {
    en: {
      title: 'Your Special Gift',
      subtitle: 'A token of my endless love for you',
      labelClosed: 'Click to Open ❤️',
      braceletLabel: 'Surprise to you',
      braceletHint: 'Close your eyes',
      message: (
        <>
          This gift represents our unbreakable bond,<br />
          Just like you, it&apos;s precious, beautiful, and rare.<br />
          Wear it and remember my love for you is eternal.
        </>
      ),
      instruction: 'Click the gift box to reveal your surprise! 🎁',
    },
    ta: {
      title: 'உனக்கான சிறப்பு பரிசு',
      subtitle: 'என் முடிவற்ற அன்புக்கு ஒரு சிறிய அடையாளம்',
      labelClosed: 'திறந்து பாரு ❤️',
      braceletLabel: 'உனக்கான சின்ன சர்ப்ரைஸ்',
      braceletHint: 'கண் மூடி ஒரு நொடி நினைத்து பார்',
      message: (
        <>
          இந்த பரிசு நம்முடைய உடைக்க முடியாத பந்தத்தை நினைவுபடுத்துவதற்கு,<br />
          உன்னைப் போலவே இது மிகவும் அழகும், விலையுயர்ந்ததும், அரியதுமாக இருக்கிறது.<br />
          இதை அணியும் ஒவ்வொரு தருணத்திலும், என் அன்பை நினைவு கூரு என் மாமா.
        </>
      ),
      instruction: 'கிப்ட் பாக்ஸை கிளிக் பண்ணு, உனக்கான சர்ப்ரைஸ் வந்து சேரும்! 🎁',
    },
  }[language]

  const handleOpen = () => {
    setIsOpen(true)
    setTimeout(() => {
      setShowBracelet(true)
    }, 1500)
  }

  return (
    <div className="gift-container">
      <div className="gift-background-effects">
        {[...Array(30)].map((_, i) => (
          <span key={i} className="sparkle-effect">✨</span>
        ))}
      </div>

      <motion.div
        className="gift-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="gift-title">{text.title}</h1>
        <p className="gift-subtitle">{text.subtitle}</p>
      </motion.div>

      <div className="gift-box-container">
        <AnimatePresence>
          {!isOpen ? (
            <motion.div
              key="closed-box"
              className="gift-box"
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
              whileHover={{ scale: 1.1 }}
              onClick={handleOpen}
            >
              <div className="box-top"></div>
              <div className="box-bottom">
                <div className="box-ribbon-vertical"></div>
                <div className="box-ribbon-horizontal"></div>
                <div className="box-bow"></div>
              </div>
              <div className="box-shine"></div>
              <div className="gift-label">{text.labelClosed}</div>
            </motion.div>
          ) : (
            <motion.div
              key="opened-box"
              className="gift-box-opened"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <motion.div
                className="box-lid"
                initial={{ y: 0, rotateX: 0 }}
                animate={{ y: -200, rotateX: -90 }}
                transition={{ duration: 1.5, ease: 'easeInOut' }}
              >
                <div className="lid-ribbon"></div>
              </motion.div>

              <AnimatePresence>
                {showBracelet && (
                  <motion.div
                    className="bracelet-reveal"
                    initial={{ scale: 0, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ 
                      duration: 1,
                      type: 'spring',
                      stiffness: 200,
                      delay: 0.3
                    }}
                  >
                    <div className="bracelet-glow"></div>
                    <div className="bracelet-container">
                      <div className="bracelet-placeholder">
                        <div className="bracelet-icon">💎</div>
                        <div className="bracelet-sparkles">
                          <span className="sparkle">✨</span>
                          <span className="sparkle">💫</span>
                          <span className="sparkle">✨</span>
                        </div>
                        <p className="bracelet-label">{text.braceletLabel}</p>
                        <p className="bracelet-hint">{text.braceletHint}</p>
                      </div>
                      {/* Replace with actual bracelet image:
                      <img src="/path/to/bracelet-image.jpg" alt="Bracelet" className="bracelet-image" />
                      */}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.div
                className="gift-message"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2, duration: 1 }}
              >
                <p className="gift-message-text">{text.message}</p>
                <div className="gift-hearts">
                  <span>💖</span>
                  <span>💕</span>
                  <span>💗</span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {!isOpen && (
        <motion.div
          className="gift-instruction"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <p>{text.instruction}</p>
        </motion.div>
      )}
    </div>
  )
}

export default Gift
