import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TrustBar from './components/TrustBar'
import About from './components/About'
import Services from './components/Services'
import Gallery from './components/Gallery'
import Promos from './components/Promos'
import Reviews from './components/Reviews'
import FAQ from './components/FAQ'
import Location from './components/Location'
import CTA from './components/CTA'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <About />
        <Services />
        <Gallery />
        <Promos />
        <Reviews />
        <FAQ />
        <Location />
        <CTA />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
