import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductShowcase from './components/ProductShowcase'
import About from './components/About'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import Gallery from './components/Gallery'
import Pricing from './components/Pricing'
import Footer from './components/Footer'

export default function App() {
  return (
    <main className="bg-[#FAF3E0] text-[#2C1A0E] font-['DM_Sans']">
      <Navbar />
      <Hero />
      <ProductShowcase />
      <About />
      <Features />
      <HowItWorks />
      <Testimonials />
      <Gallery />
      <Pricing />
      <Footer />
    </main>
  )
}