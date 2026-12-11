import { useEffect } from 'react'
import Lenis from 'lenis'
import WebGLCanvas from './components/WebGLCanvas'
import Hero from './components/Hero'
import MarqueeSection from './components/MarqueeSection'
import About from './components/About'
import Experience from './components/Experience'
import ServicesSection from './components/ServicesSection'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  useEffect(() => {
    document.title = 'Gilang -- Information Systems & Analyst'

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    // Integrasi smooth scroll Lenis untuk navigasi anchor (#about, #experience, #skills, #projects, dll.)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]')
      if (!anchor) return

      const targetId = anchor.getAttribute('href')
      if (!targetId || targetId === '#') return

      const targetEl = document.querySelector(targetId)
      if (targetEl) {
        e.preventDefault()
        lenis.scrollTo(targetEl, { offset: 0 })
      }
    }

    document.addEventListener('click', handleAnchorClick)

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  return (
    <div
      style={{ overflowX: 'clip' }}
      className="relative min-h-screen bg-[#0C0C0C] text-[#D7E2EA]"
    >
      {/* Interactive WebGL Particle Field di latar belakang */}
      <WebGLCanvas />

      <main className="relative z-10">
        <Hero />
        <MarqueeSection />
        <About />
        <Experience />
        <ServicesSection />
        <Skills />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </div>
  )
}

export default App