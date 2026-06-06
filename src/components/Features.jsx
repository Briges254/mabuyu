import { useEffect, useRef } from 'react'

export default function Features() {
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
    <section ref={ref} id="features" className="relative bg-[#F0E6C8] py-32 overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C4622D]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#E8A87C]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/10 text-[#C4622D] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase mb-6">
            ✨ Why Mabuyu
          </span>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4rem)] font-black text-[#2C1A0E] leading-tight">
            What Makes Us
            <span className="text-[#C4622D] italic"> Different</span>
          </h2>
          <p className="font-['DM_Sans'] text-[#4A2E1A] text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            We did not reinvent the snack. We perfected it. Here is what goes into every bag of Mabuyu.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0] rounded-3xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#C4622D]/10 flex items-center justify-center mb-6">
              <span className="text-2xl">🌳</span>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C1A0E] mb-3">Baobab Seeds</h3>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed">Sourced directly from wild baobab trees. Rich in vitamin C and antioxidants.</p>
            <div className="w-8 h-0.5 bg-[#C4622D] rounded-full mt-6"></div>
          </div>
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0] rounded-3xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#C4622D]/10 flex items-center justify-center mb-6">
              <span className="text-2xl">🎨</span>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C1A0E] mb-3">Vibrant Coating</h3>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed">Each seed is coated in a colourful sugar shell that bursts with flavour.</p>
            <div className="w-8 h-0.5 bg-[#C4622D] rounded-full mt-6"></div>
          </div>
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0] rounded-3xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#C4622D]/10 flex items-center justify-center mb-6">
              <span className="text-2xl">🚫</span>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C1A0E] mb-3">No Artificial Additives</h3>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed">No artificial colours, no preservatives. Just real ingredients you can trust.</p>
            <div className="w-8 h-0.5 bg-[#C4622D] rounded-full mt-6"></div>
          </div>
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0] rounded-3xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#C4622D]/10 flex items-center justify-center mb-6">
              <span className="text-2xl">📦</span>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C1A0E] mb-3">Resealable Packaging</h3>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed">Our packaging keeps Mabuyu fresh for longer. Snack now, save the rest for later.</p>
            <div className="w-8 h-0.5 bg-[#C4622D] rounded-full mt-6"></div>
          </div>
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0] rounded-3xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#C4622D]/10 flex items-center justify-center mb-6">
              <span className="text-2xl">🌍</span>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C1A0E] mb-3">Ethically Sourced</h3>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed">We work directly with local farmers across East Africa ensuring fair pay.</p>
            <div className="w-8 h-0.5 bg-[#C4622D] rounded-full mt-6"></div>
          </div>
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#FAF3E0] rounded-3xl p-8">
            <div className="w-14 h-14 rounded-2xl bg-[#C4622D]/10 flex items-center justify-center mb-6">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="font-['Playfair_Display'] text-xl font-bold text-[#2C1A0E] mb-3">Energy Boosting</h3>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed">A natural snack packed with fibre and nutrients. The perfect pick-me-up.</p>
            <div className="w-8 h-0.5 bg-[#C4622D] rounded-full mt-6"></div>
          </div>
        </div>
        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 text-center mt-20">
          <a href="#order" className="inline-flex items-center gap-2 px-10 py-5 rounded-full bg-[#2C1A0E] text-[#FAF3E0] font-['DM_Sans'] font-semibold text-sm hover:bg-[#C4622D] active:scale-95 transition-all duration-300">
            Get Your Mabuyu Today &#8594;
          </a>
        </div>
      </div>
    </section>
  )
}