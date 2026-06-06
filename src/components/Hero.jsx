import { useEffect, useRef } from 'react'

export default function Hero() {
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
    <section ref={ref} id="hero" className="relative min-h-screen bg-[#FAF3E0] flex items-center overflow-hidden">

      <div className="absolute top-20 right-10 w-72 h-72 rounded-full bg-[#E8A87C]/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-[#C4622D]/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 w-full pt-24 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <div className="flex flex-col gap-8">

            <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/10 text-[#C4622D] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase">
                🌿 East African Snack
              </span>
            </div>

            <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: '100ms' }}>
              <h1 className="font-['Playfair_Display'] text-[clamp(3rem,7vw,6rem)] font-black leading-[1.05] tracking-tight text-[#2C1A0E]">
                The Snack
                <br />
                <span className="text-[#C4622D] italic">Africa</span>
                <br />
                Loves.
              </h1>
            </div>

            <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700" style={{ transitionDelay: '200ms' }}>
              <p className="font-['DM_Sans'] text-lg text-[#4A2E1A] leading-relaxed max-w-md">
                Mabuyu — the sweet, tangy baobab seed candy that has been a staple of East African streets for generations. Now delivered straight to your door.
              </p>
            </div>

            <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 flex flex-wrap gap-4" style={{ transitionDelay: '300ms' }}>
              <a href="#order" className="inline-flex items-center px-8 py-4 rounded-full bg-[#C4622D] text-[#FAF3E0] font-['DM_Sans'] font-semibold text-sm hover:bg-[#A34E20] active:scale-95 transition-all duration-300">
                Order Now
              </a>
              <a href="#about" className="inline-flex items-center px-8 py-4 rounded-full border-2 border-[#C4622D] text-[#C4622D] font-['DM_Sans'] font-semibold text-sm hover:bg-[#C4622D] hover:text-[#FAF3E0] active:scale-95 transition-all duration-300">
                Our Story
              </a>
            </div>

            <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 pt-4 border-t border-[#D4B896]/40" style={{ transitionDelay: '400ms' }}>
              <div className="flex gap-10">
                <div className="flex flex-col">
                  <p className="font-['Playfair_Display'] text-3xl font-bold text-[#C4622D]">10k+</p>
                  <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Happy Customers</p>
                </div>
                <div className="flex flex-col">
                  <p className="font-['Playfair_Display'] text-3xl font-bold text-[#C4622D]">100%</p>
                  <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Natural Ingredients</p>
                </div>
                <div className="flex flex-col">
                  <p className="font-['Playfair_Display'] text-3xl font-bold text-[#C4622D]">5★</p>
                  <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Rated</p>
                </div>
              </div>
            </div>

          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 relative flex items-center justify-center" style={{ transitionDelay: '200ms' }}>

            <div className="absolute w-[420px] h-[420px] bg-[#E8A87C]/30" style={{ borderRadius: '40% 60% 55% 45% / 45% 40% 60% 55%', animation: 'blob 10s ease-in-out infinite' }}></div>

            <div className="relative z-10 w-72 h-72 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-[#E8A87C] to-[#C4622D] flex items-center justify-center shadow-[0_20px_60px_rgba(196,98,45,0.3)]" style={{ animation: 'float 6s ease-in-out infinite' }}>
              <div className="text-center">
                <p className="font-['Playfair_Display'] text-7xl font-black text-[#FAF3E0]">M</p>
                <p className="font-['DM_Sans'] text-[#FAF3E0]/80 italic text-lg tracking-widest">mabuyu</p>
              </div>
            </div>

            <div className="absolute top-8 right-4 bg-[#FAF3E0] rounded-2xl px-4 py-2 shadow-lg" style={{ animation: 'float 7s ease-in-out infinite 1s' }}>
              <p className="font-['DM_Sans'] text-xs font-semibold text-[#2C1A0E]">🌿 100% Natural</p>
            </div>

            <div className="absolute bottom-8 left-4 bg-[#FAF3E0] rounded-2xl px-4 py-2 shadow-lg" style={{ animation: 'float 8s ease-in-out infinite 0.5s' }}>
              <p className="font-['DM_Sans'] text-xs font-semibold text-[#2C1A0E]">🍬 Sweet and Tangy</p>
            </div>

            <div className="absolute top-1/2 -right-4 bg-[#C4622D] rounded-2xl px-4 py-2 shadow-lg" style={{ animation: 'float 9s ease-in-out infinite 2s' }}>
              <p className="font-['DM_Sans'] text-xs font-semibold text-[#FAF3E0]">⭐ Top Rated</p>
            </div>

          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <p className="font-['DM_Sans'] text-xs text-[#4A2E1A]/60 tracking-widest uppercase">Scroll</p>
        <div className="w-0.5 h-12 bg-gradient-to-b from-[#C4622D] to-transparent rounded-full"></div>
      </div>

    </section>
  )
}