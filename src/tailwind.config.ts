
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      backgroundImage: {
        'gradient-radial-vignette': 'radial-gradient(ellipse at center, rgba(0,0,0,0) 50%, rgba(0,0,0,0.7) 100%)',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'sans-serif'],
        headline: ['var(--font-manrope)', 'sans-serif'],
        code: ['monospace'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        chart: {
          '1': 'hsl(var(--chart-1))',
          '2': 'hsl(var(--chart-2))',
          '3': 'hsl(var(--chart-3))',
          '4': 'hsl(var(--chart-4))',
          '5': 'hsl(var(--chart-5))',
        },
        gold: {
            '50': '#fefce8',
            '100': '#fef9c3',
            '200': '#fef08a',
            '300': '#fde047',
            '400': '#facc15',
            '500': '#eab308',
            '600': '#ca8a04',
            '700': '#a16207',
            '800': '#854d0e',
            '900': '#713f12',
            '950': '#422006',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        'inner-strong': 'inset 0 0 10px 5px rgba(0, 0, 0, 0.5)',
      },
      keyframes: {
        'accordion-down': {
          from: {
            height: '0',
          },
          to: {
            height: 'var(--radix-accordion-content-height)',
          },
        },
        'accordion-up': {
          from: {
            height: 'var(--radix-accordion-content-height)',
          },
          to: {
            height: '0',
          },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        'pulse-slow': {
            '0%, 100%': {
                transform: 'scale(1)',
                opacity: '0.7'
            },
            '50%': {
                transform: 'scale(1.1)',
                opacity: '1'
            }
        },
        'ping-once': {
            '75%, 100%': {
                transform: 'scale(2)',
                opacity: '0'
            }
        },
        'shine': {
          'from': { backgroundPosition: '200% center' },
          'to': { backgroundPosition: '-200% center' },
        },
        'gradient-border': {
            '0%, 100%': {
              'background-position': '0% 50%',
            },
            '50%': {
              'background-position': '100% 50%',
            },
        },
        'pulse-glow': {
            '0%': {
                filter: 'drop-shadow(0 0 20px var(--glow-color)) drop-shadow(0 0 40px var(--glow-color))',
            },
            '50%': {
                filter: 'drop-shadow(0 0 40px var(--glow-color)) drop-shadow(0 0 80px var(--glow-color)) drop-shadow(0 0 120px var(--glow-color))',
            },
            '100%': {
                filter: 'drop-shadow(0 0 20px var(--glow-color)) drop-shadow(0 0 40px var(--glow-color))',
            },
        },
        'ripple-pulse': {
            '0%': { transform: 'scale(0.8)', opacity: '1' },
            '100%': { transform: 'scale(2.5)', opacity: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'float': 'float 4s ease-in-out infinite',
        'pulse-slow': 'pulse-slow 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'ping-once': 'ping-once 1s cubic-bezier(0, 0, 0.2, 1)',
        'shine': 'shine 8s linear infinite',
        'gradient-border': 'gradient-border 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
        'ripple-pulse': 'ripple-pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
