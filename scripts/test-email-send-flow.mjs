/**
 * NORTHUP STUDIO — Email Template Send Button & Resend Delivery Test Suite
 * Tests client selection, variable interpolation, recipient validation,
 * Resend API delivery, domain restrictions, and communication history logging.
 */

import communicationHandler from '../api/admin/communication.js'
import contactHandler from '../api/contact.js'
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

  // --- 1. TEMPLATE VARIABLE INTERPOLATION ---
  console.log('--- 1. TEMPLATE VARIABLE INTERPOLATION ---')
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

  // --- 2. AUTHENTICATION & PERMISSION GATES ---
  console.log('\n--- 2. AUTHENTICATION & AUTHORIZATION GATES ---')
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

  process.env.SUPABASE_URL = 'https://mock-test.supabase.co'
  process.env.SUPABASE_SERVICE_ROLE_KEY = 'mock_secret_key_12345'
  process.env.ADMIN_EMAILS = 'northup4work@gmail.com'

  const mockAuthHeaders = { authorization: 'Bearer mock_valid_jwt' }
  const origFetch = global.fetch

  // Default mock fetch for Supabase auth verification
  function setupMockFetch(resendMock = null) {
    global.fetch = async (url, opts) => {
      const urlStr = String(url)
      if (urlStr.includes('/auth/v1/user')) {
        return {
          ok: true,
          status: 200,
          json: async () => ({ id: 'admin-uuid', email: 'northup4work@gmail.com' }),
        }
      }
      if (resendMock && urlStr.includes('api.resend.com/emails')) {
        return resendMock(urlStr, opts)
      }
      // For Supabase REST insert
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

  // --- 3. SERVER-SIDE INPUT VALIDATION ---
  console.log('\n--- 3. SERVER-SIDE RECIPIENT & PAYLOAD VALIDATION ---')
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

  // --- 4. RESEND API DELIVERY & DOMAIN RESTRICTIONS ---
  console.log('\n--- 4. RESEND API DELIVERY & TESTING RESTRICTIONS ---')
  {
    process.env.RESEND_API_KEY = 're_test_dummy_key'

    // A. Mock Resend HTTP 403 Sandbox Restriction
    setupMockFetch(async () => ({
      ok: false,
      status: 403,
      text: async () => JSON.stringify({
        statusCode: 403,
        name: 'validation_error',
        message: 'You can only send testing emails to your own email address (northup4work@gmail.com). To send to other domains, you must verify a domain at resend.com/domains',
      }),
    }))

    const { req, res } = mockReqRes('POST', {
      leadId: 'lead-test-123',
      recipient: 'client@somedomain.com',
      subject: 'Project Scope',
      content: 'Dear Client, here is your project scope overview.',
    }, mockAuthHeaders)

    await communicationHandler(req, res)
    const { statusCode, responseData } = res._get()
    assert(statusCode === 422, 'Returns HTTP 422 on provider delivery failure')
    assert(responseData.success === false, 'Marks success: false on provider rejection')
    assert(responseData.status === 'failed', 'Records overallStatus as failed')
    assert(responseData.error.includes('Resend Testing Restriction'), 'Explains Resend sandbox restriction clearly')
    assert(responseData.error.includes('resend.com/domains'), 'Directs admin to verify custom domain')
    assert(responseData.log && responseData.log.status === 'failed', 'Logs failure in communication history without claiming sent')

    // B. Mock Resend Successful Delivery (HTTP 200)
    setupMockFetch(async () => ({
      ok: true,
      status: 200,
      json: async () => ({ id: 're_prod_msg_998877' }),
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
    assert(okData.results.email.id === 're_prod_msg_998877', 'Captures Resend provider message ID')
    assert(okData.log && okData.log.status === 'sent', 'Records status: sent in communication log')
  }

  // Restore env vars and fetch
  process.env.SUPABASE_URL = origSupabaseUrl || ''
  process.env.SUPABASE_SERVICE_ROLE_KEY = origSupabaseKey || ''
  process.env.ADMIN_EMAILS = origAdminEmails || ''
  process.env.RESEND_API_KEY = origResendKey || ''
  global.fetch = origFetch

  // --- 5. PRESERVE EXISTING REACH OUT FORM ---
  console.log('\n--- 5. PRESERVE EXISTING REACH OUT FORM ---')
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
