import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../LanguageContext'
import './Navigation.css'

const Navigation = () => {
  const location = useLocation()
  const { language, toggleLanguage } = useLanguage()

  const t = {
    en: {
      home: 'Home',
      memories: 'Our Memories',
      message: 'Love Message',
      gift: 'Your Gift ❤️',
      langLabel: 'EN / தமிழ்',
    },
    ta: {
      home: 'முகப்பு',
      memories: 'எங்கள் நினைவுகள்',
      message: 'காதல் கடிதம்',
      gift: 'உன் பரிசு ❤️',
      langLabel: 'தமிழ் / EN',
    },
  }[language]

  return (
    <nav className="navigation">
      <div className="nav-container">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          {t.home}
        </Link>
        <Link 
          to="/memories" 
          className={`nav-link ${location.pathname === '/memories' ? 'active' : ''}`}
        >
          {t.memories}
        </Link>
        <Link 
          to="/message" 
          className={`nav-link ${location.pathname === '/message' ? 'active' : ''}`}
        >
          {t.message}
        </Link>
        <Link 
          to="/gift" 
          className={`nav-link ${location.pathname === '/gift' ? 'active' : ''}`}
        >
          {t.gift}
        </Link>
        <button
          type="button"
          className="lang-toggle"
          onClick={toggleLanguage}
        >
          {t.langLabel}
        </button>
      </div>
    </nav>
  )
}

export default Navigation
