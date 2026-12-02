/** Bap’s & Wraps — Tailwind config.
 *  Every colour is sampled from the business's own logo or shelf graphics.
 *  After changing classes run:  npm run build  */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // ink: the logo's background (#242121), used for text and the dark bands
        ink: { DEFAULT: '#242121', soft: '#4f4740', faint: '#7a6f64' },
        // action: the logo's gold lettering and filigree (#f8d385). Reserved for Call / Send / links. Ink text on it.
        action: { DEFAULT: '#f8d385', hover: '#f3c56a', press: '#e9b552' },
        // accent: the deep ochre of the product names on their "shelf spotlight" posts. Tickets, markers, steam.
        accent: { DEFAULT: '#9a7216', soft: '#c99a35' },
        // brass: the logo's mid-tone gold (#b69b67). Line-art, rules, the route line.
        brass: { DEFAULT: '#b69b67', light: '#d9c79f' },
        // support: the logo's shadow tone (#685638). The reviews band and the shelf plank.
        support: { DEFAULT: '#685638', dark: '#4d3f28' },
        // surface: paper grounds tinted toward the logo gold, never pure white
        surface: { DEFAULT: '#f8f2e6', deep: '#efe4cf', light: '#fdfaf3' },
      },
      fontFamily: {
        // Caprasimo: chunky, friendly shop-sign serif (verified Fontsource pool, "friendly local shop")
        display: ['Caprasimo', 'Georgia', 'serif'],
        sans: ['"Albert Sans Variable"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
        // Kalam: echoes the handwritten notes Izzy's team put on the bags
        hand: ['Kalam', 'cursive'],
      },
      maxWidth: { site: '82rem' },
      transitionTimingFunction: { out: 'cubic-bezier(.2,.7,.2,1)' },
    },
  },
  plugins: [],
};
