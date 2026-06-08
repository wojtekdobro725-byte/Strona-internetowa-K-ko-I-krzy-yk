/**
 * Tailwind config — ścieżka PRODUKCYJNA (opcjonalna).
 *
 * Landing działa od ręki na Tailwind Play CDN (patrz snippets/ttt-assets.liquid),
 * co jest wygodne do edycji w Theme Editor. Do produkcji zalecamy skompilować
 * Tailwind do statycznego pliku CSS dla lepszych Core Web Vitals:
 *
 *   1) npm init -y && npm i -D tailwindcss
 *   2) npx tailwindcss -c tailwind.config.js -i ./src/tailwind.css -o ./assets/ttt.tailwind.css --minify
 *   3) W snippets/ttt-assets.liquid zamień wstrzykiwanie CDN na:
 *        {{ 'ttt.tailwind.css' | asset_url | stylesheet_tag }}
 *
 * Plik wejściowy src/tailwind.css powinien zawierać:
 *   @tailwind base; @tailwind components; @tailwind utilities;
 */
module.exports = {
  darkMode: 'media',
  content: ['./sections/*.liquid', './snippets/*.liquid', './templates/*.json'],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: '#FF5630', 600: '#E8431F', soft: '#FFE9E2' },
        ink: '#0B0B0F',
        cream: '#FAF7F2',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: { ttt: '18px', 'ttt-lg': '28px' },
    },
  },
  plugins: [],
};
