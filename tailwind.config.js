/** Bap’s & Wraps: Tailwind config.
 *  Every colour is sampled from the business's own logo (_fb-pack/images/profile.jpg).
 *  Edit here, then run `npm run build`. */
module.exports = {
  content: ['./*.html', './assets/js/**/*.js'],
  theme: {
    extend: {
      colors: {
        // ink: the logo's charcoal ground, sampled #242121. Body text, dark bands.
        ink: { DEFAULT: '#242121', soft: '#4a423c', mute: '#6a6057' },
        // action: the logo's gold "Baps & Wraps" lettering, sampled #f8d385. Call / Directions / Send only.
        action: { DEFAULT: '#f8d385', hover: '#fbe2ad', press: '#efc46c' },
        // brass: the logo's filigree mid-gold, sampled #b69b67. Drawn lines, rings, rules.
        brass: { DEFAULT: '#b69b67', light: '#d9c79f' },
        // umber: the logo's shaded gold, sampled #685638. Links and small labels on paper.
        umber: { DEFAULT: '#685638', dark: '#4d3f28' },
        // paper: warm off-white tinted toward the logo gold. Never pure white.
        paper: { DEFAULT: '#f7f1e6', deep: '#ede3d0', light: '#fbf7ef' },
        // cream: text on the ink bands (the logo's white "&").
        cream: '#fbf6ea',
      },
      fontFamily: {
        // Alegreya: calligraphic book serif, picks up the hand-lettered script in the logo
        display: ['"Alegreya Variable"', 'Georgia', 'serif'],
        // Alegreya Sans: the matching humanist sans for body and UI
        sans: ['"Alegreya Sans"', 'system-ui', '-apple-system', '"Segoe UI"', 'sans-serif'],
      },
      maxWidth: { site: '77rem' },
      transitionTimingFunction: { soft: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    },
  },
  plugins: [],
};
