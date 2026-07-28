export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F2F0EA',
        ink: '#20241F',
        'ink-muted': '#5C6259',
        hairline: '#D8D4C8',
        accent: '#C1622B',
        status: {
          todo: '#8B8F82',
          progress: '#C1622B',
          done: '#3F6B4C',
        },
        priority: {
          low: '#8B8F82',
          medium: '#C1622B',
          high: '#A32F26',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
};