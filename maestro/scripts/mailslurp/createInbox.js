output.mailSlurp = {}

if (typeof MAILSLURP_API_KEY === 'undefined' || !MAILSLURP_API_KEY) {
  throw new Error('MAILSLURP_API_KEY is required')
}

const response = http.post('https://api.mailslurp.com/inboxes/withOptions', {
  headers: {
    'x-api-key': MAILSLURP_API_KEY,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({expiresIn: 1000 * 60 * 30}), // Inbox will auto delete in 30 minutes
})

if (!response.ok) {
  throw new Error('Create inbox failed: HTTP ' + response.status)
}

const inbox = json(response.body)

if (!inbox?.id || !inbox?.emailAddress) {
  throw new Error('Create inbox returned an invalid response')
}

output.mailSlurp = {
  inboxId: inbox.id,
  emailAddress: inbox.emailAddress,
}
