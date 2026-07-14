/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Press Start 2P — pixel heading font (Minecraft style)
        heading: ['"Press Start 2P"', 'monospace'],
        // VT323 — retro pixel UI text (great for labels/tags)
        pixel:   ['"VT323"', 'monospace'],
        // Inter — clean readable body text
        body:    ['"Inter"', 'sans-serif'],
      },
      colors: {
        // ── Minecraft palette ──────────────────────────────────
        bg:        '#0c0c0c',          // deep stone / void
        card:      '#161616',          // dark stone
        primary:   '#44DFFF',          // diamond blue  ✦ main accent
        secondary: '#5CDB6F',          // grass green
        gold:      '#FFAC1C',          // Minecraft gold
        emerald:   '#17DD62',          // emerald green
        tnt:       '#FF4444',          // TNT red
        dirt:      '#9B7D2D',          // dirt brown
        wood:      '#A8762C',          // wood plank
        text:      '#E8E8E8',
        muted:     '#7A7A7A',          // stone gray
        border:    'rgba(68,223,255,0.12)',
        glass:     'rgba(68,223,255,0.04)',
      },
      backgroundImage: {
        // Diamond gradient
        'gradient-primary': 'linear-gradient(135deg, #44DFFF 0%, #5CDB6F 100%)',
        // Subtle diamond tint
        'gradient-subtle':  'linear-gradient(135deg, rgba(68,223,255,0.12) 0%, rgba(92,219,111,0.12) 100%)',
        // Diamond glow
        'gradient-glow':    'radial-gradient(ellipse at center, rgba(68,223,255,0.25) 0%, transparent 70%)',
        // Minecraft grass top
        'gradient-grass':   'linear-gradient(180deg, #5CDB6F 0%, #9B7D2D 40%, #9B7D2D 100%)',
      },
      boxShadow: {
        // Diamond glow
        'glow':     '0 0 40px rgba(68,223,255,0.35)',
        'glow-sm':  '0 0 20px rgba(68,223,255,0.2)',
        // Minecraft block inset shadow
        'mc-block': 'inset -3px -3px 0 0 rgba(0,0,0,0.5), inset 3px 3px 0 0 rgba(255,255,255,0.15)',
        'mc-btn':   'inset -4px -4px 0 0 rgba(0,0,0,0.6), inset 4px 4px 0 0 rgba(255,255,255,0.2)',
        'card':     '0 4px 40px rgba(0,0,0,0.6)',
        'glass':    '0 8px 32px rgba(0,0,0,0.4), inset 0 1px 0 rgba(68,223,255,0.08)',
      },
      borderRadius: {
        // Minecraft is square — minimal rounding
        '2xl': '0px',
        '3xl': '0px',
        '4xl': '0px',
      },
      animation: {
        'float':      'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'spin-slow':  'spin 20s linear infinite',
        'pixel-blink': 'pixelBlink 1s steps(1) infinite',
        'dig':        'dig 0.3s steps(3) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-20px)' },
        },
        pixelBlink: {
          '0%, 100%': { opacity: '1' },
          '50%':      { opacity: '0' },
        },
        dig: {
          '0%':   { transform: 'rotate(0deg)' },
          '33%':  { transform: 'rotate(-15deg)' },
          '66%':  { transform: 'rotate(15deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
      },
      screens: {
        'xs': '480px',
      },
    },
  },
  plugins: [],
};
