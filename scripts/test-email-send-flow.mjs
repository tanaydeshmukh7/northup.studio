/**
 * NORTHUP STUDIO — Email Template Send Button & Resend Delivery Test Suite
 * Tests client selection, variable interpolation, recipient validation,
 * Resend API delivery, domain restrictions, and communication history logging.
 */

import communicationHandler from '../api/admin/communication.js'
import contactHandler from '../api/contact.js'
import { escapeHtml, normalizeReplyTo, normalizeFromSender } from '../api/_lib/email.js'
import { interpolateTemplate, STARTER_TEMPLATES } from '../src/services/templateData.js'

let passed = 0
let failed = 0

function assert(condition, testName) {
  if (condition) {
    console.log(`  ✓ ${testName}`)
    passed++
  } else {
    console.error(`  ✗ FAILED: ${testName}`)
    failed++
  }
}

// Mock request and response helper
function mockReqRes(method, body = {}, headers = {}, query = {}) {
  const req = {
    method,
    body,
    headers: {
      'x-forwarded-for': '127.0.0.1',
      'user-agent': 'NorthupStudioEmailTest/1.0',
      ...headers,
    },
    query,
    socket: { remoteAddress: '127.0.0.1' },
  }

  let statusCode = 200
  let responseData = null
  const resHeaders = {}

  const res = {
    setHeader: (k, v) => {
      resHeaders[k.toLowerCase()] = v
    },
    status: (code) => {
      statusCode = code
      return res
    },
    json: (data) => {
      responseData = data
      return res
    },
    _get: () => ({ statusCode, responseData, headers: resHeaders }),
  }

  return { req, res }
}

async function runTests() {
  console.log('\n======================================================')
  console.log('NORTHUP STUDIO — CRM EMAIL TEMPLATE & SEND FLOW SUITE')
  console.log('======================================================\n')

  // --- 1. REPLY-TO NORMALIZATION & VALIDATION ---
  console.log('--- 1. REPLY-TO NORMALIZATION & SANITIZATION ---')
  {
    assert(normalizeReplyTo(undefined) === 'northup4work@gmail.com', 'Falls back to northup4work@gmail.com on undefined')
    assert(normalizeReplyTo(null) === 'northup4work@gmail.com', 'Falls back to northup4work@gmail.com on null')
    assert(normalizeReplyTo('') === 'northup4work@gmail.com', 'Falls back to northup4work@gmail.com on empty string')
    assert(normalizeReplyTo('   ') === 'northup4work@gmail.com', 'Falls back to northup4work@gmail.com on whitespace')
    assert(normalizeReplyTo('mailto:northup4work@gmail.com') === 'northup4work@gmail.com', 'Strips mailto: prefix cleanly')
    assert(normalizeReplyTo('"northup4work@gmail.com"') === 'northup4work@gmail.com', 'Strips surrounding double quotes')
    assert(normalizeReplyTo("'northup4work@gmail.com'") === 'northup4work@gmail.com', 'Strips surrounding single quotes')
    assert(normalizeReplyTo('northup4work@gmail.com\r\n') === 'northup4work@gmail.com', 'Strips trailing CRLF newlines')
    assert(normalizeReplyTo('<northup4work@gmail.com>') === 'northup4work@gmail.com', 'Strips bare angle brackets')
    assert(normalizeReplyTo('northup4work@gmail.com, hello@other.com') === 'northup4work@gmail.com', 'Extracts first valid email from comma-separated list')
    assert(normalizeReplyTo('Northup Studio <northup4work@gmail.com>') === 'Northup Studio <northup4work@gmail.com>', 'Preserves valid Display Name format')
    assert(normalizeReplyTo('invalid-no-at-sign') === 'northup4work@gmail.com', 'Replaces invalid malformed string with agency inbox fallback')

    assert(normalizeFromSender(' "Northup Studio <onboarding@resend.dev>" ') === 'Northup Studio <onboarding@resend.dev>', 'Normalizes from sender cleanly')
  }

  // --- 2. TEMPLATE VARIABLE INTERPOLATION ---
  console.log('\n--- 2. TEMPLATE VARIABLE INTERPOLATION ---')
  {
    const tpl = STARTER_TEMPLATES.find((t) => t.key === 'initial_acknowledgement')
    assert(tpl !== undefined, 'Found initial_acknowledgement template')

    const vars = {
      client_name: 'Marcus Aurelius',
      service_name: 'Custom Web Platform',
      next_step: 'Schedule a 20-minute discovery consultation',
    }

    const { text, missingVars } = interpolateTemplate(tpl.body_email, vars)
    assert(text.includes('Dear Marcus Aurelius'), 'Interpolates client_name accurately')
    assert(text.includes('Custom Web Platform'), 'Interpolates service_name accurately')
    assert(text.includes('NORTHUP STUDIO'), 'Falls back to default agency_name')
    assert(!text.includes('{{client_name}}'), 'Replaces raw template tags cleanly')
    assert(missingVars.length === 0, 'No missing variables reported when fully populated')

    // Test with missing variable
    const partial = interpolateTemplate('Hello {{client_name}}, your {{missing_token}} is ready.', { client_name: 'Marcus' })
    assert(partial.missingVars.includes('missing_token'), 'Correctly identifies unpopulated variables')
  }

  // --- 3. AUTHENTICATION & PERMISSION GATES ---
  console.log('\n--- 3. AUTHENTICATION & AUTHORIZATION GATES ---')
  {
    const { req, res } = mockReqRes('POST', { leadId: 'lead-1', content: 'Test' })
    await communicationHandler(req, res)
    const { statusCode, responseData } = res._get()
    assert(statusCode === 401, 'Rejects unauthenticated POST with 401')
    assert(responseData.authorized === false, 'Explicitly marks authorized: false')
  }

  // Set up mock Supabase env vars for testing authenticated logic
  const origSupabaseUrl = process.env.SUPABASE_URL
  const origSupabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  const origAdminEmails = process.env.ADMIN_EMAILS
  const origResendKey = process.env.RESEND_API_KEY
  const origResendTo = process.env.RESEND_TO_EMAIL

  process.env.SUPABASE_URL = 'https://mock-test.supabase.co'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'mock_secret_key_12345'
  process.env.ADMIN_EMAILS = 'northup4work@gmail.com'

  const mockAuthHeaders = { authorization: 'Bearer mock_valid_jwt' }
  const origFetch = global.fetch

  let lastResendPayload = null

  // Default mock fetch for Supabase auth verification and Resend capture
  function setupMockFetch(resendMock = null) {
    lastResendPayload = null
    global.fetch = async (url, opts) => {
      const urlStr = String(url)
      if (urlStr.includes('/auth/v1/user')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({ id: 'admin-uuid', email: 'northup4work@gmail.com' }),
        }
      }
      if (urlStr.includes('api.resend.com/emails')) {
        if (opts?.body) {
          try {
            lastResendPayload = JSON.parse(opts.body)
          } catch {}
        }
        if (resendMock) return resendMock(urlStr, opts)
        return {
          ok: true,
          status: 200,
          json: async () => ({ id: 're_test_success_123' }),
        }
      }
      if (urlStr.includes('/rest/v1/')) {
        return {
          ok: true,
          status: 201,
          json: async () => [{ id: 'mock-log-1', status: 'sent' }],
        }
      }
      return origFetch(url, opts)
    }
  }

  // --- 4. SERVER-SIDE INPUT VALIDATION ---
  console.log('\n--- 4. SERVER-SIDE RECIPIENT & PAYLOAD VALIDATION ---')
  {
    setupMockFetch()

    // A. Missing leadId
    {
      const { req, res } = mockReqRes('POST', { content: 'Hello' }, mockAuthHeaders)
      await communicationHandler(req, res)
      const { statusCode, responseData } = res._get()
      assert(statusCode === 400, 'Rejects missing leadId with 400')
      assert(responseData.error.includes('Missing required leadId'), 'Returns clear leadId error')
    }

    // B. Missing content
    {
      const { req, res } = mockReqRes('POST', { leadId: 'lead-1', content: '   ' }, mockAuthHeaders)
      await communicationHandler(req, res)
      const { statusCode, responseData } = res._get()
      assert(statusCode === 400, 'Rejects empty content with 400')
      assert(responseData.error.includes('cannot be empty'), 'Returns clear empty content error')
    }

    // C. Missing / Invalid recipient email
    {
      const { req, res } = mockReqRes('POST', { leadId: 'lead-1', content: 'Hello', recipient: 'invalid-email-address' }, mockAuthHeaders)
      await communicationHandler(req, res)
      const { statusCode, responseData } = res._get()
      assert(statusCode === 400, 'Rejects invalid recipient email with 400')
      assert(responseData.error.includes('valid client recipient email'), 'Returns actionable recipient validation error')
    }

    // D. Missing template variables validation
    {
      const { req, res } = mockReqRes('POST', {
        leadId: 'lead-1',
        recipient: 'client@example.com',
        content: 'Dear {{client_name}}, your {{missing_scope}} is pending.',
      }, mockAuthHeaders)
      await communicationHandler(req, res)
      const { statusCode, responseData } = res._get()
      assert(statusCode === 400, 'Rejects unpopulated template variables with 400')
      assert(responseData.error.includes('unpopulated variables'), 'Flags unpopulated placeholders in error response')
    }
  }

  // --- 5. RESEND API DELIVERY, REPLY-TO VERIFICATION & DOMAIN RESTRICTIONS ---
  console.log('\n--- 5. RESEND API DELIVERY, REPLY-TO VERIFICATION & TESTING RESTRICTIONS ---')
  {
    process.env.RESEND_API_KEY = 're_test_dummy_key'

    // Test A: Even if process.env.RESEND_TO_EMAIL has weird formatting (e.g. mailto:, quotes),
    // the reply_to in the actual Resend payload must be strictly normalized!
    process.env.RESEND_TO_EMAIL = '  "mailto:northup4work@gmail.com" \n'

    setupMockFetch(async () => ({
      ok: true,
      status: 200,
      json: async () => ({ id: 're_msg_valid_reply_to' }),
    }))

    const { req: replyReq, res: replyRes } = mockReqRes('POST', {
      leadId: 'lead-test-123',
      recipient: 'northup4work@gmail.com',
      subject: 'Project Scope',
      content: 'Dear Tanay, your scope agreement is ready.',
    }, mockAuthHeaders)

    await communicationHandler(replyReq, replyRes)
    const { statusCode: replyStatus, responseData: replyData } = replyRes._get()

    assert(replyStatus === 200, 'Returns HTTP 200 on normalized dispatch')
    assert(replyData.success === true, 'Marks success: true')
    assert(lastResendPayload !== null, 'Resend payload was captured')
    assert(lastResendPayload?.reply_to === 'northup4work@gmail.com', 'Strictly normalizes reply_to to northup4work@gmail.com')
    assert(lastResendPayload?.to[0] === 'northup4work@gmail.com', 'Preserves client recipient in to field')

    // Test B: Mock Resend HTTP 403 Sandbox Restriction
    setupMockFetch(async () => ({
      ok: false,
      status: 403,
      text: async () => JSON.stringify({
        statusCode: 403,
        name: 'validation_error',
        message: 'You can only send testing emails to your own email address (northup4work@gmail.com). To send to other domains, you must verify a domain at resend.com/domains',
      }),
    }))

    const { req: sandboxReq, res: sandboxRes } = mockReqRes('POST', {
      leadId: 'lead-test-123',
      recipient: 'external_client@somedomain.com',
      subject: 'Project Scope',
      content: 'Dear Client, here is your project scope overview.',
    }, mockAuthHeaders)

    await communicationHandler(sandboxReq, sandboxRes)
    const { statusCode: sandboxStatus, responseData: sandboxData } = sandboxRes._get()
    assert(sandboxStatus === 422, 'Returns HTTP 422 on provider delivery failure')
    assert(sandboxData.success === false, 'Marks success: false on provider rejection')
    assert(sandboxData.status === 'failed', 'Records overallStatus as failed')
    assert(sandboxData.error.includes('Resend Testing Restriction'), 'Explains Resend sandbox restriction clearly')
    assert(sandboxData.error.includes('resend.com/domains'), 'Directs admin to verify custom domain')
    assert(sandboxData.log && sandboxData.log.status === 'failed', 'Logs failure in communication history without claiming sent')

    // Test C: Mock Resend HTTP 422 (Provider Error format test)
    setupMockFetch(async () => ({
      ok: false,
      status: 422,
      text: async () => JSON.stringify({
        statusCode: 422,
        name: 'validation_error',
        message: 'Invalid reply_to field. The email address needs to follow the email@example.com or Name <email@example.com> format.',
      }),
    }))

    const { req: errReq, res: errRes } = mockReqRes('POST', {
      leadId: 'lead-test-123',
      recipient: 'northup4work@gmail.com',
      subject: 'Project Scope',
      content: 'Dear Tanay, your scope agreement is ready.',
    }, mockAuthHeaders)

    await communicationHandler(errReq, errRes)
    const { statusCode: errStatus, responseData: errData } = errRes._get()
    assert(errStatus === 422, 'Returns HTTP 422 on Resend 422 rejection')
    assert(errData.success === false, 'Marks success: false on 422 error')
    assert(errData.error.includes('Resend Error (422)'), 'Captures exact Resend 422 message')
    assert(errData.log && errData.log.status === 'failed', 'Never marks failed 422 email as sent')

    // Test D: Mock Resend Successful Delivery (HTTP 200) with email ID returned
    setupMockFetch(async () => ({
      ok: true,
      status: 200,
      json: async () => ({ id: 're_live_confirmed_998877' }),
    }))

    const { req: okReq, res: okRes } = mockReqRes('POST', {
      leadId: 'lead-test-123',
      recipient: 'northup4work@gmail.com',
      subject: 'Project Scope',
      content: 'Dear Tanay, your project scope is ready.',
    }, mockAuthHeaders)

    await communicationHandler(okReq, okRes)
    const { statusCode: okStatus, responseData: okData } = okRes._get()
    assert(okStatus === 200, 'Returns HTTP 200 on successful Resend dispatch')
    assert(okData.success === true, 'Marks success: true when Resend accepts message')
    assert(okData.status === 'sent', 'Records overallStatus as sent')
    assert(okData.results.email.id === 're_live_confirmed_998877', 'Captures Resend provider message ID')
    assert(okData.log && okData.log.status === 'sent', 'Records status: sent in communication log')
  }

  // Restore env vars and fetch
  process.env.SUPABASE_URL = origSupabaseUrl || ''
  process.env.SUPABASE_SERVICE_ROLE_KEY = origSupabaseKey || ''
  process.env.ADMIN_EMAILS = origAdminEmails || ''
  process.env.RESEND_API_KEY = origResendKey || ''
  process.env.RESEND_TO_EMAIL = origResendTo || ''
  global.fetch = origFetch

  // --- 6. PRESERVE EXISTING REACH OUT FORM ---
  console.log('\n--- 6. PRESERVE EXISTING REACH OUT FORM ---')
  {
    const { req, res } = mockReqRes('GET')
    await contactHandler(req, res)
    const { statusCode, responseData } = res._get()
    assert(statusCode === 405, '/api/contact rejects non-POST requests with 405')
    assert(responseData.success === false, 'Enquiry endpoint remains secure')
  }

  console.log('\n======================================================')
  console.log(`TEST SUMMARY: ${passed} passed, ${failed} failed`)
  console.log('======================================================\n')

  if (failed > 0) {
    process.exit(1)
  }
}

runTests().catch((err) => {
  console.error('Fatal test error:', err)
  process.exit(1)
})
