import { useEffect, useRef } from 'react'

export default function Testimonials() {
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
    <section ref={ref} id="testimonials" className="relative bg-[#FAF3E0] py-32 overflow-hidden">

      <div className="absolute top-0 left-0 w-96 h-96 bg-[#E8A87C]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#C4622D]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 text-center mb-20">
          <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/10 text-[#C4622D] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase mb-6">
            ❤️ Customer Love
          </span>
          <h2 className="font-['Playfair_Display'] text-[clamp(2.5rem,5vw,4rem)] font-black text-[#2C1A0E] leading-tight">
            What People
            <span className="text-[#C4622D] italic"> Are Saying</span>
          </h2>
          <p className="font-['DM_Sans'] text-[#4A2E1A] text-lg mt-6 max-w-xl mx-auto leading-relaxed">
            From Nairobi streets to living rooms across East Africa — Mabuyu has a special place in every heart.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#F0E6C8] rounded-3xl p-8 flex flex-col gap-6">
            <div className="flex gap-1">
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
            </div>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed flex-1">
              Mabuyu takes me straight back to my childhood in Mombasa. The classic flavour is absolutely perfect — sweet, tangy, and so addictive!
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-[#D4B896]/40">
              <div className="w-10 h-10 rounded-full bg-[#C4622D] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-bold text-[#FAF3E0] text-sm">AM</span>
              </div>
              <div>
                <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E] text-sm">Amina M.</p>
                <p className="font-['DM_Sans'] text-[#4A2E1A] text-xs">Mombasa, Kenya</p>
              </div>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#C4622D] rounded-3xl p-8 flex flex-col gap-6" style={{ transitionDelay: '100ms' }}>
            <div className="flex gap-1">
              <span className="text-[#FAF3E0]">★</span>
              <span className="text-[#FAF3E0]">★</span>
              <span className="text-[#FAF3E0]">★</span>
              <span className="text-[#FAF3E0]">★</span>
              <span className="text-[#FAF3E0]">★</span>
            </div>
            <p className="font-['DM_Sans'] text-[#FAF3E0] text-sm leading-relaxed flex-1">
              I ordered the spicy flavour on a whim and now I cannot stop. The kick is just right — not too hot, not too mild. Delivery was super fast too!
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-[#FAF3E0]/20">
              <div className="w-10 h-10 rounded-full bg-[#FAF3E0] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-bold text-[#C4622D] text-sm">JK</span>
              </div>
              <div>
                <p className="font-['DM_Sans'] font-semibold text-[#FAF3E0] text-sm">James K.</p>
                <p className="font-['DM_Sans'] text-[#FAF3E0]/70 text-xs">Nairobi, Kenya</p>
              </div>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#F0E6C8] rounded-3xl p-8 flex flex-col gap-6" style={{ transitionDelay: '200ms' }}>
            <div className="flex gap-1">
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
            </div>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed flex-1">
              Finally a brand that is doing justice to this iconic snack. The honey flavour is something else — my whole family is obsessed!
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-[#D4B896]/40">
              <div className="w-10 h-10 rounded-full bg-[#6B8F4E] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-bold text-[#FAF3E0] text-sm">FW</span>
              </div>
              <div>
                <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E] text-sm">Fatuma W.</p>
                <p className="font-['DM_Sans'] text-[#4A2E1A] text-xs">Kisumu, Kenya</p>
              </div>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#F0E6C8] rounded-3xl p-8 flex flex-col gap-6" style={{ transitionDelay: '300ms' }}>
            <div className="flex gap-1">
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
            </div>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed flex-1">
              The packaging is so clean and the snack stays fresh for so long. I love that there are no weird ingredients. Pure and natural — just how it should be.
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-[#D4B896]/40">
              <div className="w-10 h-10 rounded-full bg-[#C4622D] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-bold text-[#FAF3E0] text-sm">DN</span>
              </div>
              <div>
                <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E] text-sm">David N.</p>
                <p className="font-['DM_Sans'] text-[#4A2E1A] text-xs">Nakuru, Kenya</p>
              </div>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#F0E6C8] rounded-3xl p-8 flex flex-col gap-6" style={{ transitionDelay: '400ms' }}>
            <div className="flex gap-1">
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
            </div>
            <p className="font-['DM_Sans'] text-[#4A2E1A] text-sm leading-relaxed flex-1">
              Ordered for my office and everyone went crazy. We finished two bags in one afternoon. Already placed a second order. Highly recommend!
            </p>
            <div className="flex items-center gap-4 pt-4 border-t border-[#D4B896]/40">
              <div className="w-10 h-10 rounded-full bg-[#E8A87C] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-bold text-[#2C1A0E] text-sm">SO</span>
              </div>
              <div>
                <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E] text-sm">Sarah O.</p>
                <p className="font-['DM_Sans'] text-[#4A2E1A] text-xs">Nairobi, Kenya</p>
              </div>
            </div>
          </div>

          <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#2C1A0E] rounded-3xl p-8 flex flex-col items-center justify-center gap-4 text-center" style={{ transitionDelay: '500ms' }}>
            <p className="font-['Playfair_Display'] text-5xl font-black text-[#C4622D]">10k+</p>
            <p className="font-['DM_Sans'] text-[#FAF3E0] text-sm leading-relaxed">Happy customers and counting across East Africa</p>
            <div className="flex gap-1">
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
              <span className="text-[#C4622D]">★</span>
            </div>
            <p className="font-['DM_Sans'] text-[#D4B896] text-xs">Average 5.0 rating</p>
          </div>

        </div>
      </div>
    </section>
  )
}