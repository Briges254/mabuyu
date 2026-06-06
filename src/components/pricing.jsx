import { useEffect, useRef } from 'react'

export default function Pricing() {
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
    <section ref={ref} id="order" className="relative bg-[#FAF3E0] py-32 overflow-hidden">

      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8A87C]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#C4622D]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/10 text-[#C4622D] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase mb-6">
            🛒 Order Now
          </span>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4rem)] font-black text-[#2C1A0E] leading-tight">
            Pick Your
            <span className="text-[#C4622D] italic"> Pack</span>
          </h2>
          <p className="font-['DM_Sans'] text-[#4A2E1A] text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            Simple, honest pricing. No hidden charges. Free delivery on orders above KSh 500.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Starter */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#F0E6C8] rounded-3xl p-8 flex flex-col gap-6">
            <div>
              <p className="font-['DM_Sans'] text-xs font-semibold tracking-widest uppercase text-[#C4622D] mb-3">Starter</p>
              <p className="font-['Playfair_Display'] text-5xl font-black text-[#2C1A0E]">KSh 150</p>
              <p className="font-['DM_Sans'] text-sm text-[#4A2E1A] mt-1">Single bag — 50g</p>
            </div>
            <div className="w-full h-0.5 bg-[#D4B896]/40"></div>
            <div className="flex flex-col gap-3 flex-1">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#C4622D] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">1 flavour of your choice</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#C4622D] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Resealable packaging</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#C4622D] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">100% natural ingredients</p>
              </div>
            </div>
            <a href="#" className="inline-flex items-center justify-center px-6 py-4 rounded-full border-2 border-[#C4622D] text-[#C4622D] font-['DM_Sans'] font-semibold text-sm hover:bg-[#C4622D] hover:text-[#FAF3E0] active:scale-95 transition-all duration-300">
              Order Starter
            </a>
          </div>

          {/* Family — featured */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#C4622D] rounded-3xl p-8 flex flex-col gap-6 relative" style={{ transitionDelay: '150ms' }}>
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#2C1A0E] text-[#FAF3E0] font-['DM_Sans'] font-semibold text-xs tracking-wide">
                ⭐ Most Popular
              </span>
            </div>
            <div>
              <p className="font-['DM_Sans'] text-xs font-semibold tracking-widest uppercase text-[#FAF3E0]/70 mb-3">Family</p>
              <p className="font-['Playfair_Display'] text-5xl font-black text-[#FAF3E0]">KSh 500</p>
              <p className="font-['DM_Sans'] text-sm text-[#FAF3E0]/70 mt-1">4 bags — 50g each</p>
            </div>
            <div className="w-full h-0.5 bg-[#FAF3E0]/20"></div>
            <div className="flex flex-col gap-3 flex-1">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FAF3E0]/20 flex items-center justify-center shrink-0">
                  <span className="text-[#FAF3E0] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#FAF3E0]">Mix any 4 flavours</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FAF3E0]/20 flex items-center justify-center shrink-0">
                  <span className="text-[#FAF3E0] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#FAF3E0]">Free delivery included</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FAF3E0]/20 flex items-center justify-center shrink-0">
                  <span className="text-[#FAF3E0] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#FAF3E0]">Gift wrapping available</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#FAF3E0]/20 flex items-center justify-center shrink-0">
                  <span className="text-[#FAF3E0] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#FAF3E0]">Priority processing</p>
              </div>
            </div>
            <a href="#" className="inline-flex items-center justify-center px-6 py-4 rounded-full bg-[#FAF3E0] text-[#C4622D] font-['DM_Sans'] font-semibold text-sm hover:bg-[#2C1A0E] hover:text-[#FAF3E0] active:scale-95 transition-all duration-300">
              Order Family Pack
            </a>
          </div>

          {/* Bulk */}
          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#F0E6C8] rounded-3xl p-8 flex flex-col gap-6" style={{ transitionDelay: '300ms' }}>
            <div>
              <p className="font-['DM_Sans'] text-xs font-semibold tracking-widest uppercase text-[#C4622D] mb-3">Bulk</p>
              <p className="font-['Playfair_Display'] text-5xl font-black text-[#2C1A0E]">KSh 1,200</p>
              <p className="font-['DM_Sans'] text-sm text-[#4A2E1A] mt-1">12 bags — 50g each</p>
            </div>
            <div className="w-full h-0.5 bg-[#D4B896]/40"></div>
            <div className="flex flex-col gap-3 flex-1">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#C4622D] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Mix any 12 flavours</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#C4622D] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Free delivery included</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#C4622D] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Custom branding option</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-[#C4622D] text-xs">✓</span>
                </div>
                <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Dedicated support</p>
              </div>
            </div>
            <a href="#" className="inline-flex items-center justify-center px-6 py-4 rounded-full border-2 border-[#C4622D] text-[#C4622D] font-['DM_Sans'] font-semibold text-sm hover:bg-[#C4622D] hover:text-[#FAF3E0] active:scale-95 transition-all duration-300">
              Order Bulk Pack
            </a>
          </div>

        </div>

        {/* Payment methods */}
        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 mt-16 text-center">
          <p className="font-['DM_Sans'] text-sm text-[#4A2E1A] mb-6">We accept</p>
          <div className="flex items-center justify-center flex-wrap gap-4">
            <div className="px-6 py-3 bg-[#F0E6C8] rounded-2xl">
              <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E] text-sm">M-Pesa</p>
            </div>
            <div className="px-6 py-3 bg-[#F0E6C8] rounded-2xl">
              <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E] text-sm">Visa / Mastercard</p>
            </div>
            <div className="px-6 py-3 bg-[#F0E6C8] rounded-2xl">
              <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E] text-sm">Cash on Delivery</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}