// Legacy adapter forwarding to prerender.mjs
import('./prerender.mjs').catch((err) => {
  console.error('[prerender-seo adapter error]:', err)
  process.exit(1)
})
