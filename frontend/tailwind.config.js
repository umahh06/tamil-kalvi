/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#1E3A8A',
          blue: '#2563EB',
          lightBlue: '#3B82F6',
          gold: '#F59E0B',
          amber: '#D97706',
          dark: '#0F172A',
          card: '#FFFFFF',
          darkCard: '#1E293B',
          muted: '#64748B',
        },
        marutham: {
          DEFAULT: '#15803D',
          dark: '#166534',
          light: '#DCFCE7',
          surface: '#F0FDF4',
          accent: '#22C55E',
        },
        neithal: {
          DEFAULT: '#0369A1',
          dark: '#075985',
          light: '#E0F2FE',
          surface: '#F0F9FF',
          accent: '#0EA5E9',
        },
        paalai: {
          DEFAULT: '#B45309',
          dark: '#92400E',
          light: '#FEF3C7',
          surface: '#FFFBEB',
          accent: '#F59E0B',
        },
        letters: {
          DEFAULT: '#6D28D9',
          dark: '#5B21B6',
          light: '#EDE9FE',
          surface: '#FAF5FF',
          accent: '#8B5CF6',
        },
        accent: {
          gold: '#F59E0B',
          success: '#16A34A',
          warning: '#F59E0B',
          error: '#DC2626',
        }
      },
      fontFamily: {
        sans: ['Inter', 'Poppins', 'system-ui', 'sans-serif'],
        tamil: ['"Noto Sans Tamil"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        'xl': '16px',
        '2xl': '20px',
        '3xl': '24px',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(15, 23, 42, 0.06), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
        'elevated': '0 12px 32px -4px rgba(15, 23, 42, 0.1), 0 4px 12px -2px rgba(15, 23, 42, 0.06)',
        'glow-gold': '0 0 25px rgba(245, 158, 11, 0.35)',
        'glow-brand': '0 0 25px rgba(30, 58, 138, 0.35)',
      }
    },
  },
  plugins: [],
}
