import React from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/**
 * Server-side render entry point for build-time static HTML prerendering.
 * Renders the full React application DOM tree for the specified route.
 *
 * @param {string} url - The route to render (e.g. '/', '/work/atelier-estates')
 * @returns {{ html: string }}
 */
export function render(url = '/') {
  const html = renderToString(React.createElement(App, { initialRoute: url }))
  return { html }
}
