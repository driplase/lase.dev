import tailwindcss from "@tailwindcss/vite";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/sitemap',
    '@nuxtjs/i18n',
    '@nuxt/icon',
    '@nuxtjs/robots',
    'dayjs-nuxt',
    '@nuxt/content',
    '@nuxt/fonts',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/devtools',
  ],
  content: {
    experimental: { nativeSqlite: true },
  },
  fonts: {
    defaults: {
      weights: ['400 700'],
      styles: ['normal', 'italic'],
      subsets: [
        'cyrillic-ext', 
        'cyrillic', 
        'greek-ext', 
        'greek', 
        'vietnamese', 
        'latin-ext', 
        'latin',
        'japanese',
        'korean',
      ],
    },
    families: [
      {
        name: 'Nanum Gothic Coding',
        provider: 'google',
        global: true,
        subsets: ['korean'],
      },
      {
        name: 'M PLUS 2',
        provider: 'google',
        global: true,
        subsets: ['japanese'],
      },
      {
        name: 'M PLUS 1 Code',
        provider: 'google',
        global: true,
        subsets: ['japanese'],
      },
      {
        name: 'Noto Sans Korean',
        provider: 'google',
        global: true,
        subsets: ['korean'],
      },
    ],
  },
  image: {
    domains: [
      'lase.dev',
      'map.mcscr.jp',
    ]
  },
  plugins: [
  ],
  ssr: true,
  dayjs: {
    locales: ['en', 'ja', 'ko', 'sv', 'fr'],
    plugins: ['relativeTime', 'utc', 'timezone'],
    defaultLocale: 'en',
    defaultTimezone: 'Asia/Tokyo',
  },
  i18n: {
    bundle: {
      optimizeTranslationDirective: false,
    },
    defaultLocale: 'en',
    locales: [
      { code: 'en', name: 'english', file: 'en.js' },
      { code: 'fr', name: 'français', file: 'fr.js' },
      { code: 'ja', name: '日本語', file: 'ja.js' },
      { code: 'ko', name: '한국어', file: 'ko.js' },
      { code: 'sv', name: 'svenska', file: 'sv.js' },
      { code: 'xi', name: 'éxlip', file: 'xi.js' }, 
    ],
    lazy: true,
    strategy: 'prefix_except_default',
    compilation: {
      strictMessage: false,
    }
  },
  routeRules: {
    // @ts-expect-error
    '/test/**': { robots: false },
    // @ts-expect-error
    '/chores/**': { robots: false },
  },
  robots: {
    disallow: [
      '/test/**',
      '/chores/**',
    ]
  },
  site: {
    url: 'https://lase.dev',
    name: 'lase.dev',
  },
  studio: {
    // https://nuxt.studio/setup#git-provider
    repository: {
      provider: 'github',
      owner: 'driplase',
      repo: 'lase.dev',
      branch: 'master',
      private: false
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})