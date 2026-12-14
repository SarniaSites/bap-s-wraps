/** Bap’s & Wraps: Tailwind config.
 *  Colours are sampled from the business's own logo (_fb-pack/images/profile.jpg)
 *  and the gold ribbons on their shelf-spotlight posts. Run `npm run build` after edits. */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // ink: the logo's background, sampled #242121. Text on light grounds and the dark bands.
        ink: { DEFAULT: '#242121', deep: '#1b1818', soft: '#4a433d', mute: '#6b625a' },
        // action: the logo's gold lettering, sampled #f8d385. Call / Directions / Send only (ink text on it).
        action: { DEFAULT: '#f8d385', hover: '#fbe0a6', press: '#eec26a' },
        // brass: the logo's filigree mid-gold, sampled #b69b67. Drawn lines, rules, tickets' string.
        brass: { DEFAULT: '#b69b67', light: '#d8c59c' },
        // umber: the logo's shadow tone, sampled #685638. Small labels and links on paper (7:1 on paper).
        umber: { DEFAULT: '#685638', dark: '#4f412a' },
        // ribbon: the olive-gold ribbon on their "Taste of Portugal / South Africa" posts. Ticket tops only.
        ribbon: '#bfa13a',
        // paper: warm off-white tinted toward the logo gold. Never pure white.
        paper: { DEFAULT: '#f7f2e9', deep: '#ece3d2', light: '#fbf8f2' },
      },
      fontFamily: {
        // Big Shoulders Display: tall, condensed shop-sign lettering, close to the bold condensed caps on their shelf posts
        display: ['"Big Shoulders Display Variable"', '"Arial Narrow"', 'sans-serif'],
        // Karla: friendly, readable grotesque for body copy
        sans: ['"Karla Variable"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      maxWidth: { site: '76rem' },
      transitionTimingFunction: { soft: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
