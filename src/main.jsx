import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Waguri from './Waguri.jsx'
import AboutKaoruko from './About Kaoruko.jsx'
import Relationships from './Relationships.jsx'
import Album from './Album.jsx'
import './input.css'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Waguri />} />
        <Route path="/about-kaoruko" element={<AboutKaoruko />} />
        <Route path="/relationships" element={<Relationships />} />
        <Route path="/album" element={<Album />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)

