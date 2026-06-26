/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Ultra-modern dark theme
        'primary': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c3d66',
          950: '#051e3e',
        },
        'slate': {
          50: '#f8fafc',
          100: '#f1f5f9',
          150: '#e8eef7',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          850: '#1a1f2e',
          900: '#0f172a',
          950: '#020617',
        },
        'dark': {
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e5e5',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
          600: '#525252',
          700: '#404040',
          800: '#262626',
          900: '#171717',
          950: '#0a0e17',
        },
        'accent': {
          emerald: '#10b981',
          rose: '#f43f5e',
          amber: '#f59e0b',
          purple: '#a855f7',
          cyan: '#06b6d4',
        },
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['Fira Code', 'monospace'],
      },
      fontSize: {
        'xs': ['12px', { lineHeight: '16px' }],
        'sm': ['14px', { lineHeight: '20px' }],
        'base': ['16px', { lineHeight: '24px' }],
        'lg': ['18px', { lineHeight: '28px' }],
        'xl': ['20px', { lineHeight: '28px' }],
        '2xl': ['24px', { lineHeight: '32px' }],
        '3xl': ['30px', { lineHeight: '36px' }],
        '4xl': ['36px', { lineHeight: '40px' }],
        '5xl': ['48px', { lineHeight: '48px' }],
      },
      spacing: {
        'gutter': '24px',
        'section': '32px',
      },
      borderRadius: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '28px',
      },
      boxShadow: {
        'xs': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'base': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)',
        'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)',
        'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        'glow': '0 0 20px rgba(6, 182, 212, 0.3), 0 0 60px rgba(6, 182, 212, 0.15)',
        'glow-primary': '0 0 20px rgba(14, 165, 233, 0.3), 0 0 60px rgba(14, 165, 233, 0.15)',
        'glow-emerald': '0 0 20px rgba(16, 185, 129, 0.3), 0 0 60px rgba(16, 185, 129, 0.15)',
        'glow-rose': '0 0 20px rgba(244, 63, 94, 0.3), 0 0 60px rgba(244, 63, 94, 0.15)',
        'inner-glow': 'inset 0 0 20px rgba(6, 182, 212, 0.1)',
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'slide-down': 'slideDown 0.4s ease-out',
        'pulse-glow': 'pulseGlow 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s infinite',
        'float': 'float 3s ease-in-out infinite',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideDown: {
          '0%': { opacity: '0', transform: 'translateY(-10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [
    function ({ addBase, addComponents, addUtilities, theme }) {
      addBase({
        'body': {
          '@apply bg-dark-950 text-gray-100 font-sans transition-colors duration-200': {},
        },
        'h1': {
          '@apply text-4xl font-bold tracking-tight': {},
        },
        'h2': {
          '@apply text-3xl font-bold tracking-tight': {},
        },
        'h3': {
          '@apply text-2xl font-bold': {},
        },
        'h4': {
          '@apply text-xl font-semibold': {},
        },
      });

      addComponents({
        // Glass morphism card
        '.card-glass': {
          '@apply relative rounded-2xl bg-slate-900/45 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden': {},
          '&::before': {
            'content': '""',
            '@apply absolute inset-0 rounded-2xl pointer-events-none': {},
            'background': 'linear-gradient(135deg, rgba(255, 255, 255, 0.12) 0%, rgba(255, 255, 255, 0.02) 42%, rgba(6, 182, 212, 0.04) 100%)',
          },
        },
        '.panel-glass': {
          '@apply rounded-2xl bg-slate-900/55 backdrop-blur-xl border border-white/10 shadow-2xl': {},
        },
        // Solid card
        '.card': {
          '@apply rounded-2xl bg-slate-800 shadow-lg overflow-hidden border border-slate-700/50': {},
        },
        // Button variants
        '.btn-primary': {
          '@apply inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-primary-500 hover:bg-primary-600 text-white font-medium transition-all duration-200 shadow-lg hover:shadow-glow-primary disabled:opacity-50 disabled:cursor-not-allowed': {},
        },
        '.btn-secondary': {
          '@apply inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-medium transition-all duration-200 border border-slate-600': {},
        },
        '.btn-ghost': {
          '@apply inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-gray-300 hover:text-white hover:bg-slate-700/50 font-medium transition-all duration-200': {},
        },
        // Text utilities
        '.text-gradient': {
          '@apply bg-clip-text text-transparent bg-gradient-to-r from-primary-400 to-accent-cyan': {},
        },
        // Badge styles
        '.badge': {
          '@apply inline-flex items-center px-3 py-1 rounded-full text-xs font-medium': {},
        },
        '.badge-success': {
          '@apply bg-accent-emerald/20 text-accent-emerald': {},
        },
        '.badge-danger': {
          '@apply bg-accent-rose/20 text-accent-rose': {},
        },
        '.badge-warning': {
          '@apply bg-accent-amber/20 text-accent-amber': {},
        },
        '.badge-info': {
          '@apply bg-primary-500/20 text-primary-300': {},
        },
        // Input styles
        '.input-base': {
          '@apply w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-600 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-200': {},
        },
      });

      addUtilities({
        '.glass': {
          backdropFilter: 'blur(10px)',
          backgroundColor: 'rgba(15, 23, 42, 0.7)',
          borderColor: 'rgba(71, 85, 105, 0.3)',
        },
        '.scrollbar-hidden': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
        '.gradient-text': {
          '@apply bg-gradient-to-r from-primary-400 via-accent-purple to-accent-cyan bg-clip-text text-transparent': {},
        },
      });
    },
  ],
};
