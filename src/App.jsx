import { useEffect } from 'react'
import TopBar from './components/TopBar'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Agency from './components/Agency'
import Services from './components/Services'
import Locations from './components/Locations'
import Contact from './components/Contact'
import MapSection from './components/MapSection'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )
    revealElements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="bg-charcoal min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <Agency />
        <Services />
        <Locations />
        <Contact />
        <MapSection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
