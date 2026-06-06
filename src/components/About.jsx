/*
Slide in from left/right on scroll
Story card with large M lettermark + floating badges
3 brand values — Baobab Sourced, Handcrafted, Community First
CTA linking to Features section
*/

import { useEffect, useRef } from 'react'

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0', 'translate-x-0')
            entry.target.classList.remove('opacity-0', 'translate-y-8', '-translate-x-8', 'translate-x-8')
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
    <section ref={ref} id="about" className="relative bg-[#FAF3E0] py-32 overflow-hidden">

      {/* Background detail */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8A87C]/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#C4622D]/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* Left — Visual */}
          <div className="reveal-item opacity-0 -translate-x-8 transition-all duration-700 relative">

            {/* Main card */}
            <div className="relative bg-gradient-to-br from-[#C4622D] to-[#A34E20] rounded-[2.5rem] p-12 overflow-hidden">

              {/* Blob inside card */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-[#FAF3E0]/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-[#2C1A0E]/20 rounded-full blur-2xl"></div>

              <div className="relative z-10 text-center">
                <p className="font-['Playfair_Display'] text-[8rem] font-black text-[#FAF3E0]/20 leading-none select-none">M</p>
                <div className="-mt-16">
                  <p className="font-['Playfair_Display'] text-4xl font-black text-[#FAF3E0]">Mabuyu</p>
                  <p className="font-['DM_Sans'] text-[#FAF3E0]/70 mt-2 italic text-lg">Since generations</p>
                </div>
              </div>

              {/* Floating tag */}
              <div className="absolute -bottom-5 -right-5 bg-[#FAF3E0] rounded-2xl px-5 py-3 shadow-lg">
                <p className="font-['DM_Sans'] text-xs font-bold text-[#2C1A0E]">🌍 Made in East Africa</p>
              </div>
            </div>

            {/* Side stat card */}
            <div className="absolute -top-6 -left-6 bg-[#FAF3E0] border border-[#D4B896]/40 rounded-2xl px-6 py-4 shadow-[0_8px_32px_rgba(196,98,45,0.15)]">
              <p className="font-['Playfair_Display'] text-3xl font-bold text-[#C4622D]">50+</p>
              <p className="font-['DM_Sans'] text-xs text-[#4A2E1A]">Years of tradition</p>
            </div>

          </div>

          {/* Right — Text */}
          <div className="reveal-item opacity-0 translate-x-8 transition-all duration-700 flex flex-col gap-8">

            <div>
              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#C4622D]/10 text-[#C4622D] font-['DM_Sans'] font-medium text-xs tracking-widest uppercase mb-6">
                🌿 Our Story
              </span>
              <h2 className="font-['Playfair_Display'] text-[clamp(2rem,4vw,3.5rem)] font-black text-[#2C1A0E] leading-tight">
                Born on the
                <span className="text-[#C4622D] italic"> Streets </span>
                of East Africa
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              <p className="font-['DM_Sans'] text-[#4A2E1A] text-lg leading-relaxed">
                Mabuyu has been a beloved street snack across East Africa for generations. Made from the seeds of the iconic baobab tree — Africa's tree of life — each seed is carefully coated in a sweet, tangy, and sometimes spicy sugar shell.
              </p>
              <p className="font-['DM_Sans'] text-[#4A2E1A] text-lg leading-relaxed">
                We took this cherished tradition and made it accessible to everyone — whether you grew up eating it on the streets of Nairobi or are trying it for the very first time.
              </p>
            </div>

            {/* Values */}
            <div className="flex flex-col gap-4 pt-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-lg">🌳</span>
                </div>
                <div>
                  <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E]">Baobab Sourced</p>
                  <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Seeds handpicked from wild baobab trees across East Africa</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-lg">👐</span>
                </div>
                <div>
                  <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E]">Handcrafted</p>
                  <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Every batch made with care using traditional recipes</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-[#C4622D]/10 flex items-center justify-center shrink-0">
                  <span className="text-lg">💚</span>
                </div>
                <div>
                  <p className="font-['DM_Sans'] font-semibold text-[#2C1A0E]">Community First</p>
                  <p className="font-['DM_Sans'] text-sm text-[#4A2E1A]">Supporting local farmers and communities across the region</p>
                </div>
              </div>
            </div>

            <div>
              <a href="#features" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#C4622D] text-[#FAF3E0] font-['DM_Sans'] font-semibold text-sm hover:bg-[#A34E20] active:scale-95 transition-all duration-300">
                See What Makes Us Special →
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}