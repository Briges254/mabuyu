import { useEffect, useRef } from 'react'

export default function Gallery() {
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
    <section ref={ref} id="gallery" className="relative bg-[#2C1A0E] py-32 overflow-hidden">

      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C4622D]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#E8A87C]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/20 text-[#E8A87C] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase mb-6">
            📸 The Vibes
          </span>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4rem)] font-black text-[#FAF3E0] leading-tight">
            Mabuyu
            <span className="text-[#C4622D] italic"> Moments</span>
          </h2>
          <p className="font-['DM_Sans'] text-[#D4B896] text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            Every bag tells a story. Every flavour is a memory.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">

          {/* Card 1 — tall */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 row-span-2 rounded-3xl overflow-hidden bg-gradient-to-br from-[#C4622D] to-[#A34E20] p-8 flex flex-col justify-between min-h-[320px]">
            <div>
              <span className="text-5xl">🌳</span>
            </div>
            <div>
              <p className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0] mb-2">From the Baobab</p>
              <p className="font-['DM_Sans'] text-[#FAF3E0]/70 text-sm">Handpicked seeds from the tree of life</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 rounded-3xl overflow-hidden bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 p-8 flex flex-col justify-between min-h-[150px]" style={{ transitionDelay: '100ms' }}>
            <span className="text-4xl">🍬</span>
            <div>
              <p className="font-['Playfair_Display'] text-xl font-bold text-[#FAF3E0] mb-1">Classic Flavour</p>
              <p className="font-['DM_Sans'] text-[#D4B896] text-xs">Sweet and tangy perfection</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 rounded-3xl overflow-hidden bg-[#6B8F4E] p-8 flex flex-col justify-between min-h-[150px]" style={{ transitionDelay: '200ms' }}>
            <span className="text-4xl">🌍</span>
            <div>
              <p className="font-['Playfair_Display'] text-xl font-bold text-[#FAF3E0] mb-1">Made in Africa</p>
              <p className="font-['DM_Sans'] text-[#FAF3E0]/70 text-xs">Proudly East African</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 rounded-3xl overflow-hidden bg-[#E8A87C] p-8 flex flex-col justify-between min-h-[150px]" style={{ transitionDelay: '300ms' }}>
            <span className="text-4xl">🌶️</span>
            <div>
              <p className="font-['Playfair_Display'] text-xl font-bold text-[#2C1A0E] mb-1">Spicy Kick</p>
              <p className="font-['DM_Sans'] text-[#2C1A0E]/70 text-xs">For the brave ones</p>
            </div>
          </div>

          {/* Card 5 — wide */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 col-span-2 md:col-span-1 rounded-3xl overflow-hidden bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 p-8 flex flex-col justify-between min-h-[150px]" style={{ transitionDelay: '400ms' }}>
            <span className="text-4xl">🍯</span>
            <div>
              <p className="font-['Playfair_Display'] text-xl font-bold text-[#FAF3E0] mb-1">Honey Glazed</p>
              <p className="font-['DM_Sans'] text-[#D4B896] text-xs">Pure local honey drizzle</p>
            </div>
          </div>

          {/* Card 6 — full width banner */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 col-span-2 md:col-span-3 rounded-3xl overflow-hidden bg-gradient-to-r from-[#C4622D]/20 to-[#E8A87C]/20 border border-[#C4622D]/20 p-10 flex flex-col md:flex-row items-center justify-between gap-6" style={{ transitionDelay: '500ms' }}>
            <div>
              <p className="font-['Playfair_Display'] text-3xl font-black text-[#FAF3E0] mb-2">Share Your Mabuyu Moment</p>
              <p className="font-['DM_Sans'] text-[#D4B896] text-sm">Tag us on social media with #MabuyuMoments</p>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-[#FAF3E0]/10 border border-[#FAF3E0]/20 flex items-center justify-center hover:bg-[#C4622D]/30 transition-all duration-300 cursor-pointer">
                <span className="text-xl">📷</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-[#FAF3E0]/10 border border-[#FAF3E0]/20 flex items-center justify-center hover:bg-[#C4622D]/30 transition-all duration-300 cursor-pointer">
                <span className="text-xl">🐦</span>
              </div>
              <div className="w-12 h-12 rounded-full bg-[#FAF3E0]/10 border border-[#FAF3E0]/20 flex items-center justify-center hover:bg-[#C4622D]/30 transition-all duration-300 cursor-pointer">
                <span className="text-xl">📘</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}