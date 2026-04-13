module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FAFAF8',   // Page background
          100: '#F5F3EF',  // Section alt background
          200: '#F0EDE8',  // CTA section background
          800: '#2C2B28',  // Primary text
          900: '#1A1917',  // Display headings
        },
        accent: {
          DEFAULT: '#1A3A5C', // Deep navy accent
          light: '#2E5F8A',
          muted: '#8BA5BE',
        }
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],  // Display serif for headings
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],          // Body grotesque
        mono: ['var(--font-mono)', 'monospace'],                 // Code / slugs in admin
      },
      fontSize: {
        'display-xl': ['clamp(3rem, 6vw, 5.5rem)', { lineHeight: '1.05', letterSpacing: '-0.03em' }],
        'display-lg': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-md': ['clamp(1.5rem, 3vw, 2.25rem)', { lineHeight: '1.15', letterSpacing: '-0.02em' }],
      },
      spacing: {
        section: '7rem',       // Vertical section padding
        'section-sm': '4rem',
      }
    },
  },
  plugins: [],
}
