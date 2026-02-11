import { useState } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../LanguageContext'
import img2020 from '../assets/2020.jpeg'
import img2021 from '../assets/2021.jpeg'
import img2022 from '../assets/2022.jpeg'
import img2023 from '../assets/2023.jpeg'
import img2024 from '../assets/2024.jpeg'
import img2025 from '../assets/2025.jpeg'
import './Memories.css' 

const yearImages = {
  '2020': img2020,
  '2021': img2021,
  '2022': img2022,
  '2023': img2023,
  '2024': img2024,
  '2025': img2025,
}

const Memories = () => {
  const { language } = useLanguage()

  const labels = {
    en: {
      title: 'Our Beautiful Memories',
      subtitle: '5 Years of Love & Togetherness',
      footer: 'Every moment with you is a beautiful memory',
      items: [
        { id: 1, year: '2020', title: 'Love Days' },
        { id: 2, year: '2021', title: 'Married after more struggles' },
        { id: 3, year: '2022', title: 'Growing Strong' },
        { id: 4, year: '2023', title: 'Beautiful Moments' },
        { id: 5, year: '2024', title: 'Building Dreams' },
        { id: 6, year: '2025', title: 'Now with More Love' },
      ],
    },
    ta: {
      title: 'எங்கள் அழகான நினைவுகள்',
      subtitle: 'அன்பும் சேர்ந்து நடந்த 5 ஆண்டுகள்',
      footer: 'உன்னுடன் কাটும் ஒவ்வொரு நொடியும் ஒரு அழகான நினைவு',
      items: [
        { id: 1, year: '2020', title: 'காதல் நாட்கள்' },
        { id: 2, year: '2021', title: 'எதிர்ப்புகளை ஜெயித்து ஆன திருமணம்' },
        { id: 3, year: '2022', title: 'சேர்ந்து வளர்ந்த நாட்கள்' },
        { id: 4, year: '2023', title: 'அழகாக நகைத்த தருணங்கள்' },
        { id: 5, year: '2024', title: 'கனவுகளை கட்டிக் கொண்டோம்' },
        { id: 6, year: '2025', title: 'இன்னும் அதிகமான அன்பு நிரம்பிய இன்று' },
      ],
    },
  }[language]

  const [memories] = useState(labels.items)

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <div className="memories-container">
      <motion.div
        className="memories-header"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="page-title">{labels.title}</h1>
        <p className="page-subtitle">{labels.subtitle}</p>
        <div className="title-decoration">
          <span className="decoration-heart">💕</span>
          <span className="decoration-line"></span>
          <span className="decoration-heart">💖</span>
        </div>
      </motion.div>

      <motion.div
        className="memories-grid"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {memories.map((memory, index) => (
          <motion.div
            key={memory.id}
            className="memory-card"
            variants={itemVariants}
            whileHover={{ scale: 1.05, y: -10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <div className="memory-image-wrapper">
              <div className="memory-placeholder">
                <img src={yearImages[memory.year]} alt={memory.title} />
              </div>
            </div>
            <div className="memory-content">
              <div className="memory-year">{memory.year}</div>
              <h3 className="memory-title">{memory.title}</h3>
              <div className="memory-heart">💝</div>
            </div>
            <div className="memory-shine"></div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="memories-footer-text"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <p>{labels.footer}</p>
        <span className="footer-heart">❤️</span>
      </motion.div>
    </div>
  )
}

export default Memories
