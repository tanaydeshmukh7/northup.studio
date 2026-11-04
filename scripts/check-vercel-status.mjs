import https from 'https'

const commitSha = process.argv[2] || '70e7d88'

function fetchJson(urlPath) {
  return new Promise((resolve, reject) => {
    https.get({
      hostname: 'api.github.com',
      path: urlPath,
      headers: {
        'User-Agent': 'Node.js',
        'Accept': 'application/vnd.github.v3+json'
      }
    }, (res) => {
      let raw = ''
      res.on('data', chunk => { raw += chunk })
      res.on('end', () => {
        try {
          resolve(JSON.parse(raw))
        } catch (e) {
          reject(e)
        }
      })
    }).on('error', reject)
  })
}

async function run() {
  console.log('--- CHECK RUNS ---')
  const checkRuns = await fetchJson(`/repos/tanaydeshmukh7/northup.studio/commits/${commitSha}/check-runs`)
  console.log(`Total check runs: ${checkRuns.total_count}`)
  if (checkRuns.check_runs) {
    for (const cr of checkRuns.check_runs) {
      console.log(`- ${cr.name} [status: ${cr.status}, conclusion: ${cr.conclusion}]`)
      if (cr.details_url) console.log(`  details_url: ${cr.details_url}`)
      if (cr.output?.title) console.log(`  title: ${cr.output.title}`)
      if (cr.output?.summary) console.log(`  summary: ${cr.output.summary}`)
    }
  }

  console.log('\n--- DEPLOYMENTS ---')
  const deployments = await fetchJson(`/repos/tanaydeshmukh7/northup.studio/deployments?sha=${commitSha}`)
  if (Array.isArray(deployments) && deployments.length > 0) {
    for (const d of deployments) {
      console.log(`Deployment ID: ${d.id}, Environment: ${d.environment}, Ref: ${d.ref}`)
      const statuses = await fetchJson(`/repos/tanaydeshmukh7/northup.studio/deployments/${d.id}/statuses`)
      if (Array.isArray(statuses)) {
        for (const s of statuses) {
          console.log(`  - State: ${s.state}, Target URL: ${s.target_url}, Environment URL: ${s.environment_url}`)
        }
      }
    }
  } else {
    console.log('No GitHub deployments listed for sha:', commitSha)
  }
}

run().catch(console.error)
