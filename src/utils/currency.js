/**
 * NORTHUP STUDIO — Global Currency & Number Formatting Utility
 * Default locale: en-IN (Indian numbering system)
 * Default currency: INR (₹)
 * Supports international currencies (USD, etc.) for client flexibility.
 */

const CURRENCY_FORMATTERS = new Map()

/**
 * Gets or creates a cached Intl.NumberFormat instance.
 * @param {string} currency - 'INR' | 'USD' | etc.
 * @param {object} options - custom options
 * @returns {Intl.NumberFormat}
 */
function getFormatter(currency = 'INR', options = {}) {
  const normCurrency = (currency || 'INR').toUpperCase()
  const locale = normCurrency === 'INR' ? 'en-IN' : 'en-US'
  const maxFraction = options.maximumFractionDigits ?? 0
  const minFraction = options.minimumFractionDigits ?? 0

  const key = `${locale}_${normCurrency}_${minFraction}_${maxFraction}`
  if (!CURRENCY_FORMATTERS.has(key)) {
    CURRENCY_FORMATTERS.set(
      key,
      new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: normCurrency,
        maximumFractionDigits: maxFraction,
        minimumFractionDigits: minFraction,
      })
    )
  }
  return CURRENCY_FORMATTERS.get(key)
}

/**
 * Formats a numeric amount into localized currency string.
 * Examples:
 *   formatCurrency(5000, 'INR')   -> '₹5,000'
 *   formatCurrency(150000, 'INR') -> '₹1,50,000'
 *   formatCurrency(250000, 'INR') -> '₹2,50,000'
 *   formatCurrency(5000, 'USD')   -> '$5,000'
 *
 * @param {number|string} amount
 * @param {string} [currency='INR']
 * @param {object} [options={}]
 * @returns {string}
 */
export function formatCurrency(amount, currency = 'INR', options = {}) {
  const num = typeof amount === 'number' ? amount : Number(amount)
  if (isNaN(num)) return ''
  return getFormatter(currency, options).format(num)
}

/**
 * Formats explicitly in INR (en-IN, ₹, Indian digit grouping).
 * @param {number|string} amount
 * @param {object} [options={}]
 * @returns {string}
 */
export function formatINR(amount, options = {}) {
  return formatCurrency(amount, 'INR', options)
}

/**
 * Formats explicitly in USD (en-US, $) for international client flexibility.
 * @param {number|string} amount
 * @param {object} [options={}]
 * @returns {string}
 */
export function formatUSD(amount, options = {}) {
  return formatCurrency(amount, 'USD', options)
}

/**
 * Currency metadata
 */
export const CURRENCY_SYMBOLS = {
  INR: '₹',
  USD: '$',
}

export const SUPPORTED_CURRENCIES = [
  { code: 'INR', symbol: '₹', label: 'INR (₹) — India' },
  { code: 'USD', symbol: '$', label: 'USD ($) — International' },
]

export const DEFAULT_CURRENCY = 'INR'
export const DEFAULT_LOCALE = 'en-IN'
