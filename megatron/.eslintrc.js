module.exports = {
  root: true,
  env: {
    browser: true,
    node: true,
  },
  parserOptions: {
    parser: 'babel-eslint',
  },
  extends: [
    '@nuxtjs',
    'prettier',
    'prettier/vue',
    'plugin:nuxt/recommended',
  ],
  plugins: [
    'vue',
  ],
  // add your custom rules here
  rules: {
    semi: ["error", "always"],
    "comma-dangle": ["error", {
      "arrays": "always-multiline",
      "objects": "always-multiline",
      "imports": "always-multiline",
      "exports": "always-multiline",
      "functions": "never"
    }],
    'vue/component-name-in-template-casing': [
      'error',
      'kebab-case', {
        'registeredComponentsOnly': false,
        'ignores': [],
      },
    ],
    'vue/name-property-casing': [
      'error',
      'kebab-case',
    ],
    'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
  },
  globals: {
    $nuxt: true,
  },
}
