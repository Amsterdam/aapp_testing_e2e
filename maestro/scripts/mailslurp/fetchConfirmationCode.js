output.mailSlurp.confirmationCode = undefined

if (!INBOX_ID) {
  throw new Error('INBOX_ID is required')
}

if (typeof MAILSLURP_API_KEY === 'undefined' || !MAILSLURP_API_KEY) {
  throw new Error('MAILSLURP_API_KEY is required')
}

const SENTENCES = [
  'Gebruik deze code om je e-mailadres te bevestigen en je account af te ronden:', // Confirm email identifier string
  'Gebruik deze code om een nieuw wachtwoord te kiezen:', // Forgot password identifier string
]

const MAILSLURP_URL =
  'https://api.mailslurp.com/waitForLatestEmail' +
  '?inboxId=' +
  encodeURIComponent(INBOX_ID) +
  '&timeout=30000&unreadOnly=true'

const response = http.get(MAILSLURP_URL, {
  headers: {'x-api-key': MAILSLURP_API_KEY},
})

if (!response.ok) {
  throw new Error('Wait for confirmation email failed: HTTP ' + response.status)
}

const email = json(response.body)

if (!email?.body) {
  throw new Error('No email received in inbox')
}

const text = email.body
  .replace(/<[^>]*>/g, ' ')
  .replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()

const escapedSentences = SENTENCES.map(sentence =>
  sentence.replace(/[.*+?^${}()|[\]\\]/g, String.raw`\$&`),
)

const pattern = new RegExp(
  String.raw`(?:${SENTENCES.join('|')})\s*(\d{6})(?!\d)`,
  'i',
)

const match = text.match(pattern)

if (!match) {
  throw new Error('Confirmation code not found in email')
}

output.mailSlurp.confirmationCode = match[1]
