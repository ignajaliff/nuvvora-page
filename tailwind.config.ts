import type { Config } from 'tailwindcss'

// Los valores salen de las variables de app/tokens.css: para ajustar el sistema, editá ese archivo.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: 'var(--color-text)',
          soft: 'var(--color-text-secondary)',
        },
        surface: {
          DEFAULT: 'var(--color-bg)',
          alt: 'var(--color-bg-alt)',
        },
        line: {
          DEFAULT: 'var(--color-border)',
          strong: 'var(--color-border-strong)',
        },
        brand: {
          DEFAULT: 'var(--color-brand)',
          dark: 'var(--color-brand-dark)',
          light: 'var(--color-brand-light)',
        },
        success: 'var(--color-success)',
        error: 'var(--color-error)',
      },
      fontFamily: {
        sans: ['var(--font-body)'],
        heading: ['var(--font-heading)'],
        mono: ['var(--font-mono)'],
        cita: ['var(--font-cita)'],
        rotulo: ['var(--font-rotulo)'],
      },
      fontSize: {
        h1: ['var(--text-h1)', { lineHeight: 'var(--leading-h1)', letterSpacing: 'var(--tracking-h1)' }],
        h2: ['var(--text-h2)', { lineHeight: 'var(--leading-h2)', letterSpacing: 'var(--tracking-h2)' }],
        h3: ['var(--text-h3)', { lineHeight: 'var(--leading-h3)', letterSpacing: 'var(--tracking-h3)' }],
        body: ['var(--text-body)', { lineHeight: 'var(--leading-body)' }],
        small: ['var(--text-small)', { lineHeight: '1.55' }],
        label: ['var(--text-label)', { lineHeight: '1.5', letterSpacing: 'var(--tracking-label)' }],
      },
      borderRadius: {
        tag: 'var(--radius-tag)',
        btn: 'var(--radius-button)',
        card: 'var(--radius-card)',
      },
      maxWidth: {
        content: 'var(--container-max)',
        measure: 'var(--measure)',
      },
      spacing: {
        section: 'var(--space-section)',
        nav: 'var(--nav-height)',
      },
    },
  },
  plugins: [],
}
export default config
