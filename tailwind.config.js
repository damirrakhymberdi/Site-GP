/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        gp: {
          blue: '#0f5fbb',
          navy: '#082a52',
          green: '#16a163',
          forest: '#0b7c46',
          mint: '#dff8ec',
          sky: '#eaf5ff',
          ink: '#071827',
          sand: '#f5f1e7',
        },
      },
      fontFamily: {
        display: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        premium: '0 28px 80px rgba(8, 42, 82, 0.12)',
      },
      backgroundImage: {
        'hero-grid':
          'radial-gradient(circle at 20% 20%, rgba(22,161,99,0.22), transparent 30%), radial-gradient(circle at 80% 10%, rgba(15,95,187,0.24), transparent 34%), linear-gradient(135deg, #f8fcff 0%, #eef8f4 48%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
};
