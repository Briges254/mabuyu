/*
Features:

Dark espresso background — contrast section against the cream hero
4 flavour cards — Classic, Spicy, Salty, Honey with hover effects
Staggered reveal on cards
3 feature pills at the bottom — African, Natural, Delivery
*/




import { useEffect, useRef } from 'react'

export default function ProductShowcase() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0')
            entry.target.classList.remove('opacity-0', 'translate-y-8')
          }
        })
      },
      { threshold: 0.1 }
    )
    const elements = ref.current.querySelectorAll('.reveal-item')
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={ref} id="product-showcase" className="relative bg-[#2C1A0E] py-32 overflow-hidden">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#C4622D]/10 blur-3xl pointer-events-none rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/20 text-[#E8A87C] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase mb-6">
            🍬 Our Product
          </span>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4.5rem)] font-black text-[#FAF3E0] leading-tight">
            One Snack.
            <span className="text-[#C4622D] italic"> Four Flavours.</span>
          </h2>
          <p className="font-['DM_Sans'] text-[#D4B896] text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            Every bag of Mabuyu is handcrafted using baobab seeds sourced directly from East African baobab trees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 rounded-3xl overflow-hidden hover:border-[#C4622D]/40 hover:shadow-[0_20px_60px_rgba(196,98,45,0.2)] transition-all duration-300 cursor-pointer">
            <img src="/mabuyu1.jpg" alt="Classic Mabuyu" className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className="w-12 h-1 rounded-full mb-4" style={{ backgroundColor: '#C4622D' }}></div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0] mb-2">Classic</h3>
              <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed">The original sweet and tangy</p>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 rounded-3xl overflow-hidden hover:border-[#C4622D]/40 hover:shadow-[0_20px_60px_rgba(196,98,45,0.2)] transition-all duration-300 cursor-pointer" style={{ transitionDelay: '100ms' }}>
            <img src="/mabuyu2.jpg" alt="Spicy Mabuyu" className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className="w-12 h-1 rounded-full mb-4" style={{ backgroundColor: '#8B1A1A' }}></div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0] mb-2">Spicy</h3>
              <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed">A fiery kick of chili</p>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 rounded-3xl overflow-hidden hover:border-[#C4622D]/40 hover:shadow-[0_20px_60px_rgba(196,98,45,0.2)] transition-all duration-300 cursor-pointer" style={{ transitionDelay: '200ms' }}>
            <img src="/mabuyu3.jpg" alt="Salty Mabuyu" className="w-full h-48 object-cover" />
            <div className="p-6">
              <div className="w-12 h-1 rounded-full mb-4" style={{ backgroundColor: '#6B8F4E' }}></div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0] mb-2">Salty</h3>
              <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed">Perfectly salted and savoury</p>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 rounded-3xl overflow-hidden hover:border-[#C4622D]/40 hover:shadow-[0_20px_60px_rgba(196,98,45,0.2)] transition-all duration-300 cursor-pointer" style={{ transitionDelay: '300ms' }}>
            <div className="w-full h-48 bg-gradient-to-br from-[#D4A017] to-[#A07010] flex items-center justify-center">
              <span className="text-6xl">🍯</span>
            </div>
            <div className="p-6">
              <div className="w-12 h-1 rounded-full mb-4" style={{ backgroundColor: '#D4A017' }}></div>
              <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0] mb-2">Honey</h3>
              <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed">Drizzled with pure honey</p>
            </div>
          </div>

        </div>

        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 rounded-3xl p-8 flex items-center gap-4">
              <span className="text-3xl">🌍</span>
              <div>
                <p className="font-['Playfair_Display'] text-lg font-bold text-[#FAF3E0]">Proudly African</p>
                <p className="font-['DM_Sans'] text-[#D4B896] text-sm">Sourced from East Africa</p>
              </div>
            </div>
            <div className="bg-[#C4622D]/20 border border-[#C4622D]/30 rounded-3xl p-8 flex items-center gap-4">
              <span className="text-3xl">🌿</span>
              <div>
                <p className="font-['Playfair_Display'] text-lg font-bold text-[#FAF3E0]">All Natural</p>
                <p className="font-['DM_Sans'] text-[#D4B896] text-sm">No artificial additives</p>
              </div>
            </div>
            <div className="bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 rounded-3xl p-8 flex items-center gap-4">
              <span className="text-3xl">📦</span>
              <div>
                <p className="font-['Playfair_Display'] text-lg font-bold text-[#FAF3E0]">Fast Delivery</p>
                <p className="font-['DM_Sans'] text-[#D4B896] text-sm">Delivered to your door</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}