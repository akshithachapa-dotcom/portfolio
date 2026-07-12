import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Resume from './pages/Resume'
import Skills from './pages/Skills'
import Contact from './pages/Contact'
import Home from './pages/Home'
import About from './pages/About'
import Portfolio from './pages/Portfolio'
import Certificates from './pages/Certificates'
import Header from './components/Header'
import Footer from './components/Footer'
function App() {
  return (
      <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/certificates" element={<Certificates />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
      </Routes>
      <Footer />
      </>
  )
}

export default App