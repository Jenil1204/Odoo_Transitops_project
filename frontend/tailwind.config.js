export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 45px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        surface: '#f5f7ff',
        surfaceDark: '#0f172a',
      },
      backgroundImage: {
        'hero-diagonal': 'linear-gradient(135deg, rgba(59,130,246,0.12), rgba(99,102,241,0.04))',
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};
