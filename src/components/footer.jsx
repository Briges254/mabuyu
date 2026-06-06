import { useEffect, useRef } from 'react'

export default function Footer() {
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
    <footer ref={ref} id="footer" className="relative bg-[#2C1A0E] pt-24 pb-10 overflow-hidden">

      <div className="absolute top-0 left-0 w-96 h-96 bg-[#C4622D]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#E8A87C]/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">

        {/* Top CTA Banner */}
        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 bg-[#C4622D] rounded-3xl p-10 mb-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-['Playfair_Display'] text-3xl font-black text-[#FAF3E0] mb-2">Still thinking about it?</h3>
              <p className="font-['DM_Sans'] text-[#FAF3E0]/80 text-sm">Your first bag of Mabuyu is waiting. Order now and taste the difference.</p>
            </div>
            <a href="#order" className="shrink-0 inline-flex items-center px-8 py-4 rounded-full bg-[#FAF3E0] text-[#C4622D] font-['DM_Sans'] font-semibold text-sm hover:bg-[#2C1A0E] hover:text-[#FAF3E0] active:scale-95 transition-all duration-300">
              Order Now
            </a>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">

          {/* Brand */}
          <div className="md:col-span-2 flex flex-col gap-6">
            <div>
              <p className="font-['Playfair_Display'] text-3xl font-black text-[#C4622D]">Mabuyu</p>
              <p className="font-['DM_Sans'] text-[#D4B896] text-sm mt-1 italic">The Snack Africa Loves.</p>
            </div>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm leading-relaxed max-w-xs">
              Bringing the iconic East African baobab seed candy to your doorstep. Made with love, sourced with care.
            </p>
            <div className="flex gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 flex items-center justify-center hover:bg-[#C4622D]/30 transition-all duration-300 cursor-pointer">
                <span className="text-sm">📷</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 flex items-center justify-center hover:bg-[#C4622D]/30 transition-all duration-300 cursor-pointer">
                <span className="text-sm">🐦</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 flex items-center justify-center hover:bg-[#C4622D]/30 transition-all duration-300 cursor-pointer">
                <span className="text-sm">📘</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 flex items-center justify-center hover:bg-[#C4622D]/30 transition-all duration-300 cursor-pointer">
                <span className="text-sm">▶️</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <p className="font-['DM_Sans'] font-semibold text-[#FAF3E0] text-sm tracking-widest uppercase">Navigate</p>
            <a href="#about" className="font-['DM_Sans'] text-[#D4B896] text-sm hover:text-[#C4622D] transition-colors duration-300">About</a>
            <a href="#features" className="font-['DM_Sans'] text-[#D4B896] text-sm hover:text-[#C4622D] transition-colors duration-300">Features</a>
            <a href="#how-it-works" className="font-['DM_Sans'] text-[#D4B896] text-sm hover:text-[#C4622D] transition-colors duration-300">How It Works</a>
            <a href="#testimonials" className="font-['DM_Sans'] text-[#D4B896] text-sm hover:text-[#C4622D] transition-colors duration-300">Testimonials</a>
            <a href="#order" className="font-['DM_Sans'] text-[#D4B896] text-sm hover:text-[#C4622D] transition-colors duration-300">Order</a>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-4">
            <p className="font-['DM_Sans'] font-semibold text-[#FAF3E0] text-sm tracking-widest uppercase">Contact</p>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm">📍 Nairobi, Kenya</p>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm">📞 +254 700 000 000</p>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm">✉️ hello@mabuyu.co.ke</p>
            <p className="font-['DM_Sans'] text-[#D4B896] text-sm">🕐 Mon–Sat, 8am–8pm</p>
          </div>

        </div>

        {/* Divider */}
        <div className="w-full h-0.5 bg-[#FAF3E0]/10 mb-8"></div>

 
      </div>
    </footer>
  )
}       {/* Bottom bar */}
        <div className="reveal-item opacity-0 translate-y-8 transition-all duration-700">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-['DM_Sans'] text-[#D4B896] text-xs">© 2026 Mabuyu. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="font-['DM_Sans'] text-[#D4B896] text-xs hover:text-[#C4622D] transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="font-['DM_Sans'] text-[#D4B896] text-xs hover:text-[#C4622D] transition-colors duration-300">Terms of Service</a>
              <a href="#" className="font-['DM_Sans'] text-[#D4B896] text-xs hover:text-[#C4622D] transition-colors duration-300">Refund Policy</a>
            </div>
          </div>
        </div>
