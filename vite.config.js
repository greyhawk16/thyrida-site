import { defineConfig } from 'vite';

// Amplify cannot set response headers for a plain static site, so the policy
// ships in the page. It is added at build time only: the dev server needs
// inline styles for hot reload.
const policy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

const contentSecurityPolicy = {
  name: 'content-security-policy',
  apply: 'build',
  transformIndexHtml: () => [
    {
      tag: 'meta',
      attrs: { 'http-equiv': 'Content-Security-Policy', content: policy },
      injectTo: 'head-prepend',
    },
  ],
};

export default defineConfig({
  appType: 'mpa',
  plugins: [contentSecurityPolicy],
  build: {
    // Keep every file separate: the policy above allows no data: URLs.
    assetsInlineLimit: 0,
    modulePreload: false,
    rollupOptions: { input: ['index.html', 'ko/index.html'] },
  },
});
