import '@/index.css'
import { useEffect } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Header from '@/components/Header'
import TherachatPage from './pages/Therachat'
import JutPage from './pages/Jut'
import YahooResearchPage from './pages/YahooResearch'
import RelayPage from './pages/Relay'
import CoCreationPage from './pages/CoCreation'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/About'
import WritingPage from '@/pages/Writing'
import ServicesPage from '@/pages/Services'
import WorkPage from '@/pages/Work'
import ScrollToTop from './components/ScrollToTop'
import { initSoundEffects } from './lib/soundEffects'
import InspoPage from '@/pages/Inspo'

function App() {
  useEffect(() => initSoundEffects(), [])

  return (
    <BrowserRouter>
      <ScrollToTop />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="mt-0 outline-none">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/therachat" element={<TherachatPage />} />
          <Route path="/jut" element={<JutPage />} />
          <Route path="/yahooResearch" element={<YahooResearchPage />} />
          <Route path="/relay" element={<RelayPage />} />
          <Route path="/coCreation" element={<CoCreationPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/writing" element={<WritingPage />} />
          {import.meta.env.DEV && (
            <Route path="/inspo" element={<InspoPage />} />
          )}
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
