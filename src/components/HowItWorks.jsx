import { useEffect, useRef } from 'react'

export default function HowItWorks() {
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
    <section ref={ref} id="how-it-works" className="relative bg-[#2C1A0E] py-32 overflow-hidden">

      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C4622D]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#E8A87C]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/20 text-[#E8A87C] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase mb-6">
            🛒 How It Works
          </span>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4rem)] font-black text-[#FAF3E0] leading-tight">
            From Tree to
            <span className="text-[#C4622D] italic"> Your Hands</span>
          </h2>
          <p className="font-['DM_Sans'] text-[#D4B896] text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            Getting your Mabuyu is as simple as 1, 2, 3.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 flex flex-col items-center text-center gap-6">
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#C4622D] to-[#A34E20] flex items-center justify-center z-10">
              <span className="text-4xl">🛍️</span>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#FAF3E0] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-black text-[#C4622D] text-sm">1</span>
              </div>
            </div>
            <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0]">Pick Your Flavour</h3>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed max-w-xs mx-auto">
              Choose from Classic, Spicy, Salty or Honey. Mix and match to build your perfect order.
            </p>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 flex flex-col items-center text-center gap-6" style={{ transitionDelay: '150ms' }}>
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#E8A87C] to-[#C4622D] flex items-center justify-center z-10">
              <span className="text-4xl">📋</span>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#FAF3E0] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-black text-[#C4622D] text-sm">2</span>
              </div>
            </div>
            <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0]">Place Your Order</h3>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed max-w-xs mx-auto">
              Quick and easy checkout. We accept M-Pesa, card and cash on delivery across Kenya.
            </p>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 flex flex-col items-center text-center gap-6" style={{ transitionDelay: '300ms' }}>
            <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-[#6B8F4E] to-[#4E6B38] flex items-center justify-center z-10">
              <span className="text-4xl">🎉</span>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#FAF3E0] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-black text-[#C4622D] text-sm">3</span>
              </div>
            </div>
            <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0]">Enjoy!</h3>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed max-w-xs mx-auto">
              Your Mabuyu arrives fresh and ready to eat. Share with friends or keep it all to yourself.
            </p>
          </div>

        </div>

        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 mt-20">
          <div className="bg-[#C4622D]/10 border border-[#C4622D]/20 rounded-3xl p-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#FAF3E0] mb-2">Ready to snack?</h3>
                <p className="font-['DM_Sans'] text-[#D4B896] text-sm">Free delivery on orders above KSh 500 across Nairobi.</p>
              </div>
              <a href="#order" className="shrink-0 inline-flex items-center px-8 py-4 rounded-full bg-[#C4622D] text-[#FAF3E0] font-['DM_Sans'] font-semibold text-sm hover:bg-[#A34E20] active:scale-95 transition-all duration-300">
                Order Now
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}