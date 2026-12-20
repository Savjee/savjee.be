const defaultTheme = require('tailwindcss/defaultTheme')

// Semantic color tokens. The actual values live as CSS variables in
// src/site/_assets/css/main.css and switch automatically with the user's
// color scheme (light/dark). Using RGB channels keeps opacity modifiers
// (e.g. bg-accent/10) working.
const token = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "src/site/_includes/**/*.html",
    "src/site/*.{html,liquid}",
  ],
  theme: {
    fontFamily: {
      sans: [
        ...defaultTheme.fontFamily.sans
      ],
      mono: [
        ...defaultTheme.fontFamily.mono
      ]
    },
    colors: {
      inherit: 'inherit',
      transparent: 'transparent',
      current: 'currentColor',
      white: '#FFFFFF',
      black: '#000000',

      // ---- Semantic tokens (preferred) ----
      bg: token('bg'),
      surface: token('surface'),
      raised: token('raised'),
      line: token('line'),
      ink: token('ink'),
      body: token('body'),
      heading: token('heading'),
      muted: token('muted'),
      accent: token('accent'),
      'accent-strong': token('accent-strong'),
      'on-accent': token('on-accent'),
      btn: token('btn'),
      'btn-hover': token('btn-hover'),
      navy: {
        DEFAULT: '#1E2546',
        900: '#0B0F1C',
        800: '#131A2C',
        700: '#1A2238',
      },

      // ---- Legacy brand names ----
      // Still referenced from inline HTML inside some posts and courses.
      'savjeered': '#E62643',
      'savjeered-darkmode': '#FF4E6A',
      'savjeeblue': '#1E2546',
      'savjeeblack': '#333333',
      'savjeewhite': '#FFFFFF',
      'savjeelightgrey': '#E5E5E5',
      'savjeelightgrey2': '#F5F5F5',
      'savjeelightgrey3': '#7F7F7F',
      'savjeelightgrey4': '#CCCCCC',
      'savjeelightgrey5': '#FAFAFA',
      'darkmode-alt-bg': '#111b27'
    },
    extend: {
      maxWidth: {
        '320': '320px',
        'prose': '44rem',
      },
      letterSpacing: {
        tightest: '-0.035em',
      },
      boxShadow: {
        'card': '0 1px 2px rgb(16 24 40 / 0.04), 0 1px 3px rgb(16 24 40 / 0.06)',
        'card-hover': '0 12px 24px -8px rgb(16 24 40 / 0.18)',
      },
      typography: () => {
        // Both the default and the legacy "dark" modifier point at the same
        // CSS variables, so `prose dark:prose-dark` keeps working everywhere.
        const vars = {
          '--tw-prose-body': 'rgb(var(--c-body))',
          '--tw-prose-headings': 'rgb(var(--c-heading))',
          '--tw-prose-lead': 'rgb(var(--c-muted))',
          '--tw-prose-links': 'rgb(var(--c-accent-strong))',
          '--tw-prose-bold': 'rgb(var(--c-ink))',
          '--tw-prose-counters': 'rgb(var(--c-muted))',
          '--tw-prose-bullets': 'rgb(var(--c-accent) / 0.7)',
          '--tw-prose-hr': 'rgb(var(--c-line))',
          '--tw-prose-quotes': 'rgb(var(--c-ink))',
          '--tw-prose-quote-borders': 'rgb(var(--c-accent))',
          '--tw-prose-captions': 'rgb(var(--c-muted))',
          '--tw-prose-code': 'rgb(var(--c-ink))',
          '--tw-prose-pre-code': 'rgb(var(--c-ink))',
          '--tw-prose-pre-bg': 'rgb(var(--c-surface))',
          '--tw-prose-th-borders': 'rgb(var(--c-line))',
          '--tw-prose-td-borders': 'rgb(var(--c-line))',
        };

        return {
          DEFAULT: {
            css: {
              ...vars,
              'h1, h2, h3, h4': {
                letterSpacing: '-0.02em',
                fontWeight: '800',
              },
              'h3, h4': {
                fontWeight: '700',
              },
              a: {
                fontWeight: '500',
                textDecorationLine: 'underline',
                textDecorationThickness: '1px',
                textUnderlineOffset: '3px',
                textDecorationColor: 'rgb(var(--c-accent-strong) / 0.4)',
                transition: 'text-decoration-color .15s ease',
              },
              'a:hover': {
                textDecorationColor: 'rgb(var(--c-accent-strong))',
                textDecorationThickness: '2px',
              },
              'code::before': { content: 'none' },
              'code::after': { content: 'none' },
              ':not(pre) > code': {
                fontWeight: '500',
                fontSize: '0.85em',
                padding: '0.15em 0.4em',
                borderRadius: '0.375rem',
                backgroundColor: 'rgb(var(--c-surface))',
                border: '1px solid rgb(var(--c-line))',
              },
              pre: {
                borderRadius: '0.75rem',
                border: '1px solid rgb(var(--c-line))',
              },
              img: {
                borderRadius: '0.75rem',
              },
              video: {
                borderRadius: '0.75rem',
              },
              blockquote: {
                fontStyle: 'normal',
                fontWeight: '400',
                color: 'rgb(var(--c-muted))',
                borderLeftWidth: '3px',
              },
              'blockquote p:first-of-type::before': { content: 'none' },
              'blockquote p:last-of-type::after': { content: 'none' },
              'thead th': {
                color: 'rgb(var(--c-heading))',
                textAlign: 'left',
              },
            }
          },
          dark: {
            css: vars,
          },
        };
      },
    }
  },
  safelist: [
    "csl-bib-body",
    "footnote-ref",
    "footnotes"
  ],
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-base-font-size')({
      baseFontSize: 18,
    }),
  ],
}
