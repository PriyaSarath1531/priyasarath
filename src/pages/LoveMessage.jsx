import { motion } from 'framer-motion'
import { useLanguage } from '../LanguageContext'
import './LoveMessage.css'

const LoveMessage = () => {
  const { language } = useLanguage()

  const messages = {
    en: {
      headerTitle: 'A Love Letter',
      headerSubtitle: 'From My Heart to Yours',
      sections: [
        { type: 'greeting', text: 'My Mama,' },
        {
          type: 'paragraph',
          text:
            "Five years ago, on February 12th, we promised to love each other forever. Today, as we celebrate our 5th anniversary, my heart overflows with gratitude for every moment we've shared.",
        },
        {
          type: 'paragraph',
          text:
            "You are not just my husband, but my best friend, my confidant, and my greatest blessing. Through these years, we've laughed together, grown together, and built a life filled with beautiful memories.",
        },
        {
          type: 'paragraph',
          text:
            "Thank you for your unconditional love, for standing by me through everything, and for making every day feel like a celebration. You make my world brighter with your smile and warmer with your presence.",
        },
        {
          type: 'paragraph',
          text:
            'As we step into another year together, I look forward to creating more beautiful memories, sharing more dreams, and loving you even more deeply.',
        },
        {
          type: 'paragraph',
          text:
            'You are my forever, my always, and my everything. Happy 5th Anniversary, my love!',
        },
        { type: 'closing', text: 'With all my love, forever and always,' },
        { type: 'signature', text: 'Your priya ❤️' },
      ],
    },
    ta: {
      headerTitle: 'ஒரு காதல் கடிதம்',
      headerSubtitle: 'என் இதயத்திலிருந்து உன் இதயத்திற்கு',
      sections: [
        { type: 'greeting', text: 'என் மாமா,' },
        {
          type: 'paragraph',
          text:
            'ஐந்து வருடங்களுக்கு முன் பிப்ரவரி 12ம் தேதி, நாமொரு வாழ்க்கை முழுக்க ஒருவரை ஒருவர் நேசிக்க வாக்குக் கொடுத்தோம். இன்று நம்முடைய 5ம் ஆண்டு நாளை கொண்டாடும் இந்த நேரத்தில், நம்முடைய ஒவ்வொரு நொடியையும் நினைத்தால் என் இதயம் நன்றி உணர்வால் நிரம்பி வழிகிறது.',
        },
        {
          type: 'paragraph',
          text:
            'நீ என் கணவன் மட்டும் இல்லை, என் நெருங்கிய தோழன், என் ரகசியங்களை பகிரும் நண்பன், என் வாழ்க்கையின் அழகான வரம். இந்த வருடங்களில் நாம்சேர்ந்து சிரித்தோம், போராடினோம், வளர்ந்தோம், எத்தனை அழகான நினைவுகளையும் உருவாக்கினோம்.',
        },
        {
          type: 'paragraph',
          text:
            'என்னை எந்த நிலையில் இருந்தாலும் அன்பாக ஏற்றுக்கொண்டதற்கும், எல்லா சூழ்நிலைகளிலும் எனக்கு துணையாக இருந்ததற்கும், ஒவ்வொரு நாளையும் ஒரு கொண்டாட்டமாக உணர வைத்ததற்கும் நன்றி. உன் சிரிப்பு என் உலகத்தை ஒளிவிடச் செய்கிறது, உன் இருப்பு என் இதயத்தைச் சூடாக்குகிறது.',
        },
        {
          type: 'paragraph',
          text:
            'இப்படியே இன்னொரு ஆண்டுக்குள் நாம்செல்லும் இந்த தருணத்தில், இன்னும் நிறைய அழகான நினைவுகளை உன்னுடன் உருவாக்க, இன்னும் நிறைய கனவுகளை பகிர்ந்து கொள்ள, இன்னும் ஆழமாக உன்னை நேசிக்க நான் ஆவலாக காத்திருக்கிறேன்.',
        },
        {
          type: 'paragraph',
          text:
            'என் என்றும், என் அனைத்தும் நீய்தான். என் வாழ்க்கை முழுதும் நான் நேசிக்கும் மனிதன் நீய்தான். இனிய 5ம் ஆண்டு நாள் வாழ்த்துக்கள் என் காதலனே!',
        },
        { type: 'closing', text: 'என் அன்புடன், என்றும் உன்,' },
        { type: 'signature', text: 'உன் பிரியா ❤️' },
      ],
    },
  }[language]

  const messageSections = messages.sections

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  return (
    <div className="love-message-container">
      <div className="message-background-decoration">
        {[...Array(20)].map((_, i) => (
          <span key={i} className="floating-heart-decoration">💕</span>
        ))}
      </div>

      <motion.div
        className="message-header"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="message-icon">💌</div>
        <h1 className="message-title">{messages.headerTitle}</h1>
        <p className="message-subtitle">{messages.headerSubtitle}</p>
      </motion.div>

      <motion.div
        className="message-content"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="letter-paper">
          <div className="letter-content">
            {messageSections.map((section, index) => (
              <motion.p
                key={index}
                className={`message-text message-${section.type}`}
                variants={itemVariants}
              >
                {section.text}
              </motion.p>
            ))}
          </div>
          <div className="letter-decoration-top"></div>
          <div className="letter-decoration-bottom"></div>
        </div>
      </motion.div>

      <motion.div
        className="message-footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3, duration: 1 }}
      >
        <div className="message-hearts">
          <span className="footer-heart-icon">💖</span>
          <span className="footer-heart-icon">💕</span>
          <span className="footer-heart-icon">💗</span>
        </div>
      </motion.div>
    </div>
  )
}

export default LoveMessage
