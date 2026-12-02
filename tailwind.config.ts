import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    // INLINE_LINK_CLASS in src/lib/inline-links.tsx is a class string. Without this line it is
    // generated only while another scanned file happens to spell the same classes out.
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
    // Tests and server code carry no markup. Scanning them would add utilities nothing uses:
    // the hidden-text tests name "max-h-0", "invisible" and "scale-0", and the CSS has no reason to.
    '!./src/lib/**/__tests__/**',
    '!./src/lib/server/**',
    '!./src/lib/crm/**',
  ],
  theme: {
    extend: {
      fontFamily: {
        'syne': ['var(--font-syne)', 'sans-serif'],
        'space-grotesk': ['var(--font-space-grotesk)', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};

export default config;
