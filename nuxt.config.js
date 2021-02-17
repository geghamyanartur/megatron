import i18n from "./i18n";
const pkg = require("./package");

require("dotenv").config();

module.exports = {
  mode: "spa",
  components: true,
  /*
   ** Headers of the page
   */
  server: {
    host: "0", // default: localhost
  },

  head: {
    title: process.env.APP_NAME || pkg.name,
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      {
        hid: "description",
        name: "description",
        content: process.env.APP_DESC || pkg.description,
      },
      {
        property: "og:title",
        content: process.env.APP_NAME || pkg.name,
      },
      {
        property: "og:description",
        content: process.env.APP_DESC || pkg.description,
      },
      {
        property: "og:image",
        content:
          process.env.APP_URL ||
          "https://megatron.live" + "/android-chrome-512x512.png",
      },
      {
        property: "og:url",
        content: process.env.APP_URL || "https://megatron.live/",
      },
      {
        property: "og:type",
        content: "website",
      },
    ],
    link: [
      {
        rel: "shortcut icon",
        type: "image/x-icon",
        href: `/megatron.svg?v=${pkg.version}`,
      },
      {
        rel: "apple-touch-icon",
        href: `/apple-touch-icon.png?v=${pkg.version}`,
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        href: `/favicon-16x16.png?v=${pkg.version}`,
      },
      {
        rel: "stylesheet",
        href:
          "https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;700&display=swap",
      },
    ],
  },
  /*
   ** Customize the progress-bar color
   */
  loading: { color: "#fff" },
  /*
   ** Global CSS
   */
  css: ["@/assets/scss/app.scss"],
  styleResources: {
    scss: [
      "@/node_modules/bootstrap/scss/_functions.scss",
      "@/node_modules/bootstrap/scss/_mixins.scss",
      "@/assets/scss/_variables.scss",
    ],
  },
  /*
   ** Plugins to load before mounting the App
   */
  plugins: [
    "~/plugins/identicon",
    "~/plugins/tronweb",
    // '~/plugins/ipfs',
    "~/plugins/numbers",
    "~/plugins/vClickOutside",
    "~/plugins/vue-counter",
    "~/plugins/vueintersect",
  ],

  /*
   ** Nuxt.js dev-modules
   */
  buildModules: [
    "@nuxtjs/svg",
    "@nuxtjs/style-resources",
    "@nuxtjs/localforage",
    "@nuxtjs/axios",
    // 'nuxt-purgecss',
    // Simple usage
    "@nuxtjs/moment",

    // With options
    [
      "@nuxtjs/moment",
      {
        /* module options */
      },
    ],
  ],
  purgeCSS: {
    whitelist: () => ["html", "body", "#__nuxt", "#__layout"],
    whitelistPatterns: () => [/navbar/, /alert/, /bg/, /dropdown/],
  },
  /*
   ** Nuxt.js modules
   */
  modules: [
    "nuxt-babel",
    // '@nuxtjs/axios',
    "@nuxtjs/dotenv",
    "vue-scrollto/nuxt",
    [
      "nuxt-i18n",
      {
        locales: [
          {
            code: "en",
            name: "English",
          },
          // {
          //   code: "ru",
          //   name: "Russian",
          // },
          // {
          //   code: "arm",
          //   name: "Armenian",
          // },
        ],
        defaultLocale: "en",
        vueI18n: {
          fallbackLocale: "en",
          messages: i18n,
        },
      },
    ],
  ],
  // fontawesome: {
  //   component: 'fa',
  //   imports: [
  //     {
  //       set: '@fortawesome/free-solid-svg-icons',
  //       icons: ['fas'],
  //     },
  //   ],
  // },
  /*
   ** Axios module configuration
   ** See https://axios.nuxtjs.org/options
   */
  axios: {},
  /*
   ** Build configuration
   */
  build: {
    extractCSS: true,
    /*
     ** You can extend webpack config here
     */
    extend(config, ctx) {
      // Run ESLint on save
      if (ctx.isDev && ctx.isClient) {
        config.module.rules.push({
          enforce: "pre",
          test: /\.(js|vue)$/,
          loader: "eslint-loader",
          exclude: /(node_modules)/,
          options: {
            fix: true,
          },
        });
      }
    },
  },
  generate: {
    fallback: true,
  },
};
