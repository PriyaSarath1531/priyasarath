import { motion } from 'framer-motion'
import { useLanguage } from '../LanguageContext'
import './Footer.css'

const Footer = () => {
  const { language } = useLanguage()

  const text = {
    en: {
      message: 'Made with all my love for you, my Mama',
      names: 'Priya Loves Sarath',
      date: '12th February 2026 - Our 5th Anniversary',
      forever: 'Forever Yours ❤️',
    },
    ta: {
      message: 'என் மாமாவுக்காக என் முழு அன்புடனும் செய்த பரிசு இது',
      names: 'ப்ரியா காதலுடன் சரத்',
      date: 'பிப்ரவரி 12, 2026 - நம்முடைய 5ம் ஆண்டு நாள்',
      forever: 'என்றும் உன்தான் ❤️',
    },
  }[language]

  return (
    <footer className="footer">
      <motion.div
        className="footer-content"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="footer-hearts">
          <span className="footer-heart">💕</span>
          <span className="footer-heart">💖</span>
          <span className="footer-heart">💗</span>
        </div>
        
        <div className="footer-text">
          <p className="footer-message">
            {text.message}
          </p>
          <p className="footer-names">
            {text.names}
          </p>
          <p className="footer-date">
            {text.date}
          </p>
        </div>

        <div className="footer-decoration">
          <div className="footer-line"></div>
          <span className="footer-icon">💍</span>
          <div className="footer-line"></div>
        </div>

        <div className="footer-love">
          <p>{text.forever}</p>
        </div>
      </motion.div>
    </footer>
  )
}

export default Footer
