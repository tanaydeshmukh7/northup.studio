import { formatCurrency, formatINR, formatUSD } from '../src/utils/currency.js'

console.log('--- CURRENCY FORMATTING TEST ---')
const testCases = [
  { val: 5000, curr: 'INR', expected: '₹5,000' },
  { val: 15000, curr: 'INR', expected: '₹15,000' },
  { val: 25000, curr: 'INR', expected: '₹25,000' },
  { val: 100000, curr: 'INR', expected: '₹1,00,000' },
  { val: 250000, curr: 'INR', expected: '₹2,50,000' },
  { val: 5000, curr: 'USD', expected: '$5,000' },
]

let passed = 0
for (const tc of testCases) {
  const result = formatCurrency(tc.val, tc.curr)
  // Note: Intl might put non-breaking space depending on Node version
  const cleanResult = result.replace(/\u00a0/g, ' ').replace(/\s+/g, '')
  const cleanExpected = tc.expected.replace(/\s+/g, '')
  if (cleanResult === cleanExpected) {
    console.log(`✓ formatCurrency(${tc.val}, '${tc.curr}') -> ${result}`)
    passed++
  } else {
    console.error(`✗ FAIL: formatCurrency(${tc.val}, '${tc.curr}') -> got "${result}", expected "${tc.expected}"`)
  }
}

console.log(`\nResult: ${passed}/${testCases.length} tests passed.`)
if (passed !== testCases.length) process.exit(1)
