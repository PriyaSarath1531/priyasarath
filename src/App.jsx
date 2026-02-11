import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Memories from './pages/Memories'
import LoveMessage from './pages/LoveMessage'
import Gift from './pages/Gift'
import Footer from './components/Footer'
import Navigation from './components/Navigation'
import { LanguageProvider } from './LanguageContext'
import './App.css'

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="App">
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/message" element={<LoveMessage />} />
            <Route path="/gift" element={<Gift />} />
          </Routes>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  )
}

export default App
