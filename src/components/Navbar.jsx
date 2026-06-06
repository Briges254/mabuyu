import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={'fixed top-0 left-0 right-0 z-50 transition-all duration-500 ' + (scrolled ? 'bg-[#FAF3E0]/95 backdrop-blur-md shadow-lg' : 'bg-transparent')}>
      <div className="max-w-7xl mx-auto px-6 md:px-20 py-5 flex items-center justify-between">

        {/* Logo */}
        <a href="#" className="font-['Playfair_Display'] text-2xl font-black text-[#C4622D]">
          Mabuyu
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          <li><a href="#about" className="text-sm font-medium text-[#2C1A0E] hover:text-[#C4622D] transition-colors duration-300">About</a></li>
          <li><a href="#features" className="text-sm font-medium text-[#2C1A0E] hover:text-[#C4622D] transition-colors duration-300">Features</a></li>
          <li><a href="#how-it-works" className="text-sm font-medium text-[#2C1A0E] hover:text-[#C4622D] transition-colors duration-300">How It Works</a></li>
          <li><a href="#testimonials" className="text-sm font-medium text-[#2C1A0E] hover:text-[#C4622D] transition-colors duration-300">Testimonials</a></li>
        </ul>

        {/* CTA */}
        <a href="#order" className="hidden md:inline-flex px-6 py-3 rounded-full bg-[#C4622D] text-[#FAF3E0] font-semibold text-sm hover:bg-[#A34E20] transition-all duration-300">
          Order Now
        </a>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden flex flex-col gap-1.5 p-2">
          <span className={'block w-6 h-0.5 bg-[#2C1A0E] rounded-full transition-all duration-300 ' + (menuOpen ? 'rotate-45 translate-y-2' : '')}></span>
          <span className={'block w-6 h-0.5 bg-[#2C1A0E] rounded-full transition-all duration-300 ' + (menuOpen ? 'opacity-0' : '')}></span>
          <span className={'block w-6 h-0.5 bg-[#2C1A0E] rounded-full transition-all duration-300 ' + (menuOpen ? '-rotate-45 -translate-y-2' : '')}></span>
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={'md:hidden overflow-hidden transition-all duration-500 ' + (menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0')}>
        <ul className="flex flex-col px-6 pb-6 gap-4 list-none bg-[#FAF3E0]">
          <li><a href="#about" onClick={() => setMenuOpen(false)} className="text-base font-medium text-[#2C1A0E] hover:text-[#C4622D]">About</a></li>
          <li><a href="#features" onClick={() => setMenuOpen(false)} className="text-base font-medium text-[#2C1A0E] hover:text-[#C4622D]">Features</a></li>
          <li><a href="#how-it-works" onClick={() => setMenuOpen(false)} className="text-base font-medium text-[#2C1A0E] hover:text-[#C4622D]">How It Works</a></li>
          <li><a href="#testimonials" onClick={() => setMenuOpen(false)} className="text-base font-medium text-[#2C1A0E] hover:text-[#C4622D]">Testimonials</a></li>
          <li><a href="#order" onClick={() => setMenuOpen(false)} className="inline-flex px-6 py-3 rounded-full bg-[#C4622D] text-[#FAF3E0] font-semibold text-sm">Order Now</a></li>
        </ul>
      </div>
    </nav>
  )
}