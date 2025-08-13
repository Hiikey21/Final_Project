module.exports = {
  extends: ['next/core-web-vitals'],
  rules: {
    // Disable rules that might cause build issues
    '@next/next/no-img-element': 'off',
    'react/no-unescaped-entities': 'off',
  },
  ignorePatterns: [
    '.next/',
    'out/',
    'node_modules/',
    '*.config.js',
    '*.config.mjs'
  ]
}
