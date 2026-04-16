/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        astate: {
          red: '#d31e3a',
          'red-dark': '#9a0b22',
          'red-bright': '#ff4466',
          'red-soft': '#fde8ec',
        },
        ink: {
          DEFAULT: '#15161a',        // refined near-black, slight warmth
          soft: '#282a30',
          deep: '#0a0b0e',
          graphite: '#1d1e23',
          slate: '#3b3d46',
        },
        surface: {
          DEFAULT: '#f8f6f1',       // warm off-white — slight paper tint
          alt: '#efece4',
          card: '#ffffff',
          sunken: '#f2efe9',
        },
        hairline: {
          DEFAULT: '#e5e1d6',
          soft: '#ebe7dc',
        },
        muted: {
          DEFAULT: '#5c5d66',
          soft: '#8a8b95',
          faint: '#b8b6ad',
        },
      },
      fontFamily: {
        sans: ['"Figtree"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tightest: '-0.04em',
        'tight-dash': '-0.02em',
      },
      boxShadow: {
        'card': '0 1px 2px rgba(21,22,26,0.04), 0 2px 8px -1px rgba(21,22,26,0.05)',
        'card-lg': '0 2px 4px rgba(21,22,26,0.04), 0 12px 36px -8px rgba(21,22,26,0.12)',
        'hero': '0 1px 0 rgba(21,22,26,0.04), 0 14px 40px -12px rgba(21,22,26,0.14)',
        'red-glow': '0 6px 24px -8px rgba(211,30,58,0.4), 0 1px 4px -1px rgba(211,30,58,0.18)',
      },
      backgroundImage: {
        'graphite': 'linear-gradient(180deg, #15161a 0%, #1d1e23 100%)',
        'graphite-mesh':
          'radial-gradient(ellipse 50% 40% at 92% 100%, rgba(211,30,58,0.08), transparent 55%), linear-gradient(180deg, #15161a 0%, #1a1b20 100%)',
        'red-sheen':
          'linear-gradient(135deg, #d31e3a 0%, #ff4466 100%)',
        'metric-fade':
          'linear-gradient(180deg, transparent 50%, rgba(211,30,58,0.04) 100%)',
      },
    },
  },
  plugins: [],
};
