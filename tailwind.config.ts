import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // ALEXANDROS Theme: The Marble Temple (Light/Stone)
        obsidian: '#F2F0E9', // Broken White / Alabaster (Main Background)
        stone: '#E6E2D6',    // Travertine / Aged Limestone (Secondary Background)
        
        marble: '#2A2F35',   // Charcoal / Dark Iron (Text & Content)
        
        gold: '#9C7C38',     // Antique Bronze/Gold (Darker for readability on light bg)
        tyrian: '#66023C',   // Tyrian Purple (Unchanged - High Contrast)
        verdigris: '#3A5A4A', // Darker Verdigris for contrast against light stone
        oxide: '#8B2E2E',    // Clay Red
      },
      fontFamily: {
        serif: ['var(--font-serif)', 'Cinzel', 'serif'],
        mono: ['var(--font-mono)', 'Space Mono', 'monospace'],
      },
      backgroundImage: {
        'stone-gradient': 'linear-gradient(to bottom right, #F2F0E9, #E6E2D6)',
        'marble-texture': 'radial-gradient(circle at center, rgba(0, 0, 0, 0.03) 0%, transparent 70%)',
      },
    },
  },
  plugins: [],
};

export default config;
