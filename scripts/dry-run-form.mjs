/**
 * DRY RUN — RegistrationForm payload simulator.
 *
 * Builds the EXACT JSON body src/components/form/RegistrationForm.jsx
 * sends to the lead backend, and validates the phone with the SAME
 * libphonenumber utils the form lazy-loads (intl-tel-input/utils).
 *
 * NO network request is made to the lead endpoint — no lead is created.
 *
 * Usage:
 *   node scripts/dry-run-form.mjs                    # sample data
 *   node scripts/dry-run-form.mjs John Doe john@example.com "+61412345678"
 *   node scripts/dry-run-form.mjs --invalid          # demonstrate phone rejection
 *   node scripts/dry-run-form.mjs --honeypot         # demonstrate bot drop
 */
import utils from 'intl-tel-input/utils'
import { FORM_ENDPOINT, OFFER_NAME, OFFER_WEBSITE } from '../src/data/content.js'

// Mirrors handleSubmit() in RegistrationForm.jsx
function buildPayload({ firstName, lastName, email, phone, origin }) {
  return {
    firstName,
    lastName,
    email,
    phone, // full international (E.164) — what iti.getNumber() returns
    offerName: OFFER_NAME,
    offerWebsite: OFFER_WEBSITE,
    custom1: origin.hostname,
    custom2: origin.href,
    custom3: 'a',
  }
}

function section(title) {
  console.log('\n' + '─'.repeat(72))
  console.log(' ' + title)
  console.log('─'.repeat(72))
}

// ── Scenarios ──
const args = process.argv.slice(2)
const mode = args.find((a) => a.startsWith('--'))

section('FORM CONFIG (src/data/content.js)')
console.log(' endpoint      :', FORM_ENDPOINT)
console.log(' offerName     :', OFFER_NAME)
console.log(' offerWebsite  :', OFFER_WEBSITE)

if (mode === '--honeypot') {
  section('HONEYPOT SCENARIO — bot filled the hidden "website" field')
  console.log(' handleSubmit() sees honeypotRef.value !== ""')
  console.log(' => returns immediately, SILENTLY. No validation, no fetch.')
  console.log(' => no payload is ever built or sent.')
  process.exit(0)
}

const [argFirst, argLast, argEmail, argPhone] = args.filter((a) => !a.startsWith('--'))
const firstName = argFirst || 'John'
const lastName = argLast || 'Doe'
const email = argEmail || 'john.doe@example.com'

// ── Phone validation (same utils the form uses) ──
section('PHONE VALIDATION (intl-tel-input/utils — same lib the form lazy-loads)')

let phone = ''
if (argPhone) {
  // Determine country from the +dial code via formatNumber's guessing:
  // simplest is to test against the country of the E.164 prefix.
  phone = argPhone
} else {
  phone = mode === '--invalid' ? '+61123' : '+61412345678' // invalid vs sample AU mobile
}

// The form validates with iti.isValidNumber() for the SELECTED country.
// Country selection is auto-detected via ipwho.is; default is 'au'.
const detectIso2 = (p) => {
  // map dial code → ISO2 for the sample set (mirrors ipwho.is detection)
  if (p.startsWith('+61')) return 'au'
  if (p.startsWith('+44')) return 'gb'
  if (p.startsWith('+1')) return 'us'
  if (p.startsWith('+92')) return 'pk'
  return 'au'
}
const iso2 = detectIso2(phone)
const valid = utils.isValidNumber(phone, iso2)
// iti.getNumber() calls utils.formatNumber(number, iso2, undefined) → E.164
const e164 = utils.formatNumber(phone, iso2, undefined)

console.log(' raw input      :', phone)
console.log(' detected ISO2  :', iso2, '(ipwho.is → default "au")')
console.log(' isValidNumber  :', valid)

if (mode === '--invalid' || !valid) {
  section('INVALID PHONE — what the form does')
  console.log(' setPhoneError("Please enter a valid phone number")')
  console.log(' => status back to idle, NO fetch, NO payload sent.')
  if (mode !== '--invalid') process.exit(0)
}

if (mode === '--invalid') {
  // Show a valid example for comparison
  const okPhone = '+61498765432'
  console.log('\n (for comparison, a valid AU number +61498765432 →', utils.isValidNumber(okPhone, 'au') + ')')
  process.exit(0)
}

// ── Payloads (exact body the form would POST) ──
section('PAYLOAD — dev origin (what a local dry run would send)')
console.log(JSON.stringify(buildPayload({
  firstName, lastName, email, phone: e164,
  origin: new URL('http://localhost:5173/'),
}), null, 2))

section('PAYLOAD — production origin (what the live site sends)')
console.log(JSON.stringify(buildPayload({
  firstName, lastName, email, phone: e164,
  origin: new URL('https://theaitrader.ai/'),
}), null, 2))

section('NETWORK (what handleSubmit would do)')
console.log(` fetch("${FORM_ENDPOINT}", {`)
console.log(`   method: 'POST',`)
console.log(`   headers: { 'Content-Type': 'application/json' },`)
console.log(`   body: <the JSON above>`)
console.log(` })`)
console.log('\n On res.ok  → setStatus(success), reset fields, navigate("/thank-you")')
console.log(' On failure → setStatus(error), inline "Something went wrong. Please try again shortly."')
console.log('\n NOTE: no request was actually sent during this dry run — no lead created.')
