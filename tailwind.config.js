/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Core brand palette — earthy, warm, organic
                primary: {
                    DEFAULT: '#C4622D', // burnt sienna
                    light: '#D4784A',
                    dark: '#A34E20',
                },
                secondary: {
                    DEFAULT: '#E8A87C', // warm sand
                    light: '#F2C4A0',
                    dark: '#D08A5A',
                },
                cream: {
                    DEFAULT: '#FAF3E0', // parchment
                    dark: '#F0E6C8',
                },
                espresso: {
                    DEFAULT: '#2C1A0E', // deep brown/near-black
                    light: '#4A2E1A',
                },
                olive: {
                    DEFAULT: '#6B8F4E', // muted green accent
                    light: '#8AAD68',
                    dark: '#4E6B38',
                },
                sand: '#D4B896',
                clay: '#B5541F',
            },

            fontFamily: {
                display: ['"Playfair Display"', 'Georgia', 'serif'],
                body: ['"DM Sans"', 'sans-serif'],
                accent: ['"Cormorant Garamond"', 'serif'], // for italic accents
            },

            fontSize: {
                'display-xl': ['clamp(3.5rem, 8vw, 7rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
                'display-lg': ['clamp(2.5rem, 5vw, 4.5rem)', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
                'display-md': ['clamp(1.8rem, 3vw, 2.8rem)', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
            },

            spacing: {
                'section': '8rem',    // consistent vertical section padding
                'section-sm': '5rem',
            },

            borderRadius: {
                'organic': '40% 60% 55% 45% / 45% 40% 60% 55%', // blob shape
                'pill': '999px',
            },

            backgroundImage: {
                'grain': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.4'/%3E%3C/svg%3E\")",
                'warm-gradient': 'linear-gradient(135deg, #FAF3E0 0%, #F0E0C0 50%, #E8C99A 100%)',
                'hero-gradient': 'radial-gradient(ellipse at 60% 40%, #E8A87C33 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, #C4622D22 0%, transparent 50%)',
            },

            boxShadow: {
                'warm-sm': '0 2px 12px rgba(196, 98, 45, 0.15)',
                'warm-md': '0 8px 32px rgba(196, 98, 45, 0.2)',
                'warm-lg': '0 20px 60px rgba(196, 98, 45, 0.25)',
                'inner-warm': 'inset 0 2px 20px rgba(196, 98, 45, 0.1)',
            },

            animation: {
                'float': 'float 6s ease-in-out infinite',
                'float-slow': 'float 9s ease-in-out infinite',
                'fade-up': 'fadeUp 0.7s ease forwards',
                'fade-in': 'fadeIn 0.6s ease forwards',
                'scale-in': 'scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
                'slide-right': 'slideRight 0.6s ease forwards',
                'spin-slow': 'spin 20s linear infinite',
                'marquee': 'marquee 20s linear infinite',
            },

            keyframes: {
                float: {
                    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                    '33%': { transform: 'translateY(-18px) rotate(2deg)' },
                    '66%': { transform: 'translateY(-8px) rotate(-1deg)' },
                },
                fadeUp: {
                    from: { opacity: '0', transform: 'translateY(30px)' },
                    to: { opacity: '1', transform: 'translateY(0)' },
                },
                fadeIn: {
                    from: { opacity: '0' },
                    to: { opacity: '1' },
                },
                scaleIn: {
                    from: { opacity: '0', transform: 'scale(0.85)' },
                    to: { opacity: '1', transform: 'scale(1)' },
                },
                slideRight: {
                    from: { opacity: '0', transform: 'translateX(-30px)' },
                    to: { opacity: '1', transform: 'translateX(0)' },
                },
                marquee: {
                    from: { transform: 'translateX(0)' },
                    to: { transform: 'translateX(-50%)' },
                },
            },

            transitionTimingFunction: {
                'spring': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
                'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
            },

            transitionDuration: {
                '400': '400ms',
            },

            screens: {
                'xs': '480px',
            },
        },
    },
    plugins: [],
}