import { build } from 'vite'
import path from 'path'
import { fileURLToPath, pathToFileURL } from 'url'
import fs from 'fs'
import { SEO_PAGES, getPageJsonLd, BASE_PRODUCTION_URL } from '../src/services/seoData.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const rootDir = path.resolve(__dirname, '..')
const distPath = path.resolve(rootDir, 'dist')
const ssrOutDir = path.resolve(distPath, '.ssr-temp')
const templatePath = path.resolve(distPath, 'index.html')

async function prerender() {
  console.log('[prerender] 1. Building Vite SSR bundle for build-time static HTML generation...')

  if (!fs.existsSync(templatePath)) {
    console.error('[prerender] Error: dist/index.html not found! Run client build first.')
    process.exit(1)
  }

  const template = fs.readFileSync(templatePath, 'utf8')

  await build({
    root: rootDir,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: ssrOutDir,
      emptyOutDir: true,
    },
  })

  console.log('[prerender] 2. Loading SSR bundle into Node...')
  const entryServerPath = path.resolve(ssrOutDir, 'entry-server.js')
  const { render } = await import(pathToFileURL(entryServerPath).href)

  console.log('[prerender] 3. Rendering static HTML for all production routes...')

  const routes = Object.keys(SEO_PAGES)

  for (const route of routes) {
    const page = SEO_PAGES[route]
    const { html: appHtml } = render(route)

    let html = template

    // Inject rendered React markup directly into <div id="root">
    html = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`)

    // Title
    html = html.replace(/<title>.*?<\/title>/i, `<title>${page.title}</title>`)

    // Canonical
    html = html.replace(
      /<link\s+rel=["']canonical["']\s+href=["'][^"']*["']\s*\/?>/i,
      `<link rel="canonical" href="${page.canonical}" />`
    )

    // Meta description
    html = html.replace(
      /<meta\s+name=["']description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="description" content="${page.description}" />`
    )

    // Meta keywords
    if (page.keywords) {
      html = html.replace(
        /<meta\s+name=["']keywords["']\s+content=["'][^"']*["']\s*\/?>/i,
        `<meta name="keywords" content="${page.keywords}" />`
      )
    }

    // Open Graph
    html = html.replace(
      /<meta\s+property=["']og:title["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:title" content="${page.ogTitle || page.title}" />`
    )
    html = html.replace(
      /<meta\s+property=["']og:description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:description" content="${page.ogDescription || page.description}" />`
    )
    html = html.replace(
      /<meta\s+property=["']og:url["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:url" content="${page.canonical}" />`
    )
    html = html.replace(
      /<meta\s+property=["']og:image["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:image" content="${page.ogImage}" />`
    )
    html = html.replace(
      /<meta\s+property=["']og:type["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta property="og:type" content="${page.ogType || 'website'}" />`
    )
    if (page.ogImageAlt) {
      html = html.replace(
        /<meta\s+property=["']og:image:alt["']\s+content=["'][^"']*["']\s*\/?>/i,
        `<meta property="og:image:alt" content="${page.ogImageAlt}" />`
      )
    }

    // Twitter
    html = html.replace(
      /<meta\s+name=["']twitter:url["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="twitter:url" content="${page.canonical}" />`
    )
    html = html.replace(
      /<meta\s+name=["']twitter:title["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="twitter:title" content="${page.title}" />`
    )
    html = html.replace(
      /<meta\s+name=["']twitter:description["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="twitter:description" content="${page.description}" />`
    )
    html = html.replace(
      /<meta\s+name=["']twitter:image["']\s+content=["'][^"']*["']\s*\/?>/i,
      `<meta name="twitter:image" content="${page.ogImage}" />`
    )

    // Robots
    if (page.noindex) {
      if (html.includes('name="robots"')) {
        html = html.replace(
          /<meta\s+name=["']robots["']\s+content=["'][^"']*["']\s*\/?>/i,
          `<meta name="robots" content="noindex, nofollow" />`
        )
      } else {
        html = html.replace('</head>', '  <meta name="robots" content="noindex, nofollow" />\n  </head>')
      }
    }

    // JSON-LD Structured Data
    const jsonLd = getPageJsonLd(route)
    if (jsonLd) {
      const jsonLdStr = JSON.stringify(jsonLd, null, 2)
      html = html.replace(
        /<script\s+type=["']application\/ld\+json["'][^>]*>[\s\S]*?<\/script>/i,
        `<script type="application/ld+json" id="seo-schema">\n${jsonLdStr}\n    </script>`
      )
    }

    // Output target
    if (route === '/') {
      fs.writeFileSync(templatePath, html, 'utf8')
      console.log(`[prerender] ✓ Homepage -> dist/index.html (${appHtml.length.toLocaleString()} chars body)`)
    } else {
      const targetDir = path.resolve(distPath, route.replace(/^\//, ''))
      fs.mkdirSync(targetDir, { recursive: true })
      const targetFile = path.resolve(targetDir, 'index.html')
      fs.writeFileSync(targetFile, html, 'utf8')
      console.log(`[prerender] ✓ ${route} -> ${path.relative(rootDir, targetFile)} (${appHtml.length.toLocaleString()} chars body)`)
    }
  }

  // Clean up SSR temp directory
  try {
    fs.rmSync(ssrOutDir, { recursive: true, force: true })
  } catch (err) {
    // Ignore cleanup errors
  }

  console.log('[prerender] 4. All routes successfully prerendered with full static HTML!')
}

prerender().catch((err) => {
  console.error('[prerender] Build-time prerender failed:', err)
  process.exit(1)
})
