if (!INBOX_ID) {
  throw new Error('INBOX_ID is required')
}

if (typeof MAILSLURP_API_KEY === 'undefined' || !MAILSLURP_API_KEY) {
  throw new Error('MAILSLURP_API_KEY is required')
}

const response = http.delete(
  'https://api.mailslurp.com/inboxes/' + encodeURIComponent(INBOX_ID),
  {headers: {'x-api-key': MAILSLURP_API_KEY}},
)

if (!response.ok) {
  throw new Error('Delete inbox failed: HTTP ' + response.status)
}

output.mailSlurp = {}
