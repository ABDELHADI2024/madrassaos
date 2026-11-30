import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: 'var(--sms-primary, #0F4C81)',
          secondary: 'var(--sms-secondary, #0F172A)',
          accent: 'var(--sms-accent, #10B981)',
        },
      },
    },
  },
  plugins: [],
};

export default config;
