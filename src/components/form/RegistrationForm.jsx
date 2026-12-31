'use client'

import { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import 'intl-tel-input/styles'
import { HiArrowRight, HiLockClosed } from 'react-icons/hi'
import { detectCountry } from '../../lib/geo'
import { FORM_ENDPOINT, OFFER_NAME, OFFER_WEBSITE } from '../../data/content'

const STATUS = { idle: 'idle', loading: 'loading', success: 'success', error: 'error' }

const initialFields = { firstName: '', lastName: '', email: '', consent: true }

const inputCls =
  'w-full px-3.5 py-2.5 rounded-lg bg-[var(--bg)] border border-[var(--border)] text-[var(--text)] text-sm placeholder-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent-light)] transition-all'

/**
 * Shared registration form (hero + contact), mirroring the working
 * starlightbitvox-au.com form's rules:
 * - required first/last name, email, valid international phone, consent
 * - honeypot "website" field: bots that fill it get silently dropped
 * - phone auto-detected via ipwho.is, validated with libphonenumber
 * - POSTs JSON {firstName, lastName, email, phone, offerName, offerWebsite, custom1, custom2, custom3}
 *   directly to the PHP backend; phone in full international format
 * - success → navigate('/thank-you')
 */
export default function RegistrationForm({
  idPrefix = 'reg',
  title,
  subtitle,
  submitLabel = 'Create Account For Free',
  trustText = 'Creating an account costs nothing. A personal account manager will phone you and help you get started.',
}) {
  const router = useRouter()
  const [fields, setFields] = useState(initialFields)
  const [status, setStatus] = useState(STATUS.idle)
  const [phoneError, setPhoneError] = useState('')
  const honeypotRef = useRef(null)
  const phoneInputRef = useRef(null)
  const itiRef = useRef(null)
  const itiModuleRef = useRef(null)
  const utilsPromiseRef = useRef(null)

  // Code-split: the intl-tel-input plugin (UI only, no phone-number
  // utils) loads on demand via a dynamic import, so it stays out of the
  // initial JS bundle. The heavy libphonenumber utils chunk loads
  // lazily at the first submit (see ensureUtils below).
  // The field starts on Australia, then switches to the visitor's
  // country once the IP lookup resolves.
  useEffect(() => {
    if (!phoneInputRef.current) return
    let cancelled = false
    let iti = null

    import('intl-tel-input').then(({ default: intlTelInput }) => {
      // `itiRef.current` guard: a StrictMode double-mount can resolve a
      // first import after its cleanup already ran a second mount - skip
      // it so the input never gets two competing iti instances.
      if (cancelled || !phoneInputRef.current || itiRef.current) return
      itiModuleRef.current = intlTelInput
      iti = intlTelInput(phoneInputRef.current, {
        initialCountry: 'au',
        separateDialCode: true,
        placeholderNumberPolicy: 'AGGRESSIVE', // country-specific example placeholder
        placeholderNumberType: 'MOBILE',
        // Always render the country picker as an anchored dropdown. AUTO
        // switches to a detached fullscreen popup on narrow/coarse-pointer
        // screens, which reads as a modal and loses the site's styling.
        countrySelectorMode: 'DROPDOWN',
      })
      itiRef.current = iti

      // Detect the visitor's country from their IP (one cached request
      // shared by all forms on the page) and update the field; on any
      // failure the Australia default stays in place.
      detectCountry().then((iso2) => {
        if (!cancelled && iso2 && iso2 !== 'au') {
          iti.setSelectedCountry(iso2)
        }
      })
    })

    return () => {
      cancelled = true
      iti?.destroy()
      itiRef.current = null
    }
  }, [])

  // Load the libphonenumber utils once, lazily, on the first submit.
  // attachUtils() dedupes concurrent calls; keep our own promise so a
  // submit that races an in-flight load still waits for completion.
  const ensureUtils = () => {
    if (!utilsPromiseRef.current) {
      utilsPromiseRef.current = itiModuleRef.current
        ?.attachUtils(() => import('intl-tel-input/utils'))
        .catch(() => {})
    }
    return utilsPromiseRef.current
  }

  const setField = (name) => (e) =>
    setFields((f) => ({
      ...f,
      [name]: e.target.type === 'checkbox' ? e.target.checked : e.target.value,
    }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Honeypot condition: silently drop submissions from bots.
    if (honeypotRef.current?.value) return

    setStatus(STATUS.loading)
    try {
      // First submit waits for the lazy phone-utils chunk before
      // validating; later submits reuse the loaded module.
      await ensureUtils()

      // Phone condition: must be a valid number for the selected country.
      const iti = itiRef.current
      const phone = iti?.getNumber()
      if (!phone || !iti?.isValidNumber()) {
        setPhoneError('Please enter a valid phone number')
        setStatus(STATUS.idle)
        return
      }
      setPhoneError('')
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: fields.firstName,
          lastName: fields.lastName,
          email: fields.email,
          phone,
          offerName: OFFER_NAME,
          offerWebsite: OFFER_WEBSITE,
          custom1: window.location.hostname,
          custom2: window.location.href,
          custom3: 'a',
        }),
      })
      if (!res.ok) throw new Error(`Request failed (${res.status})`)
      setStatus(STATUS.success)
      setFields(initialFields)
      iti?.setNumber('')
      router.push('/thank-you')
    } catch {
      // Endpoint rate-limits to 3 attempts / 5 min per IP.
      setStatus(STATUS.error)
    }
  }

  return (
    <div>
      {title && <h2 className="text-lg font-semibold text-[var(--text)] text-center mb-1">{title}</h2>}
      {subtitle && <p className="text-[13px] text-[var(--text-secondary)] text-center mb-5">{subtitle}</p>}
      <form onSubmit={handleSubmit} autoComplete="off" className="space-y-3.5">
        {/* Honeypot - hidden from real users, bots fill it and get dropped */}
        <input
          ref={honeypotRef}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          style={{ position: 'absolute', left: '-9999px', width: '1px', height: '1px', opacity: 0 }}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${idPrefix}-first`} className="block text-sm font-medium text-[var(--text)] mb-1.5">First Name</label>
            <input
              id={`${idPrefix}-first`}
              type="text"
              name="first_name"
              placeholder="John"
              autoComplete="given-name"
              value={fields.firstName}
              onChange={setField('firstName')}
              required
              className={inputCls}
            />
          </div>
          <div>
            <label htmlFor={`${idPrefix}-last`} className="block text-sm font-medium text-[var(--text)] mb-1.5">Last Name</label>
            <input
              id={`${idPrefix}-last`}
              type="text"
              name="last_name"
              placeholder="Doe"
              autoComplete="family-name"
              value={fields.lastName}
              onChange={setField('lastName')}
              required
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className="block text-sm font-medium text-[var(--text)] mb-1.5">Email</label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            value={fields.email}
            onChange={setField('email')}
            required
            className={inputCls}
          />
        </div>

        <div>
          <label htmlFor={`${idPrefix}-phone`} className="block text-sm font-medium text-[var(--text)] mb-1.5">Phone Number</label>
          <div className="phone-iti">
            <input
              ref={phoneInputRef}
              id={`${idPrefix}-phone`}
              type="tel"
              name="phone"
              autoComplete="tel"
              aria-label="Phone number"
              required
              className={inputCls}
            />
          </div>
          {phoneError && <span className="block text-[12px] text-[var(--red)] mt-1.5">{phoneError}</span>}
        </div>

        <label className="flex items-start gap-2.5 text-[12px] text-[var(--text-muted)] leading-relaxed cursor-pointer select-none">
          <input
            type="checkbox"
            name="reg-consent"
            checked={fields.consent}
            onChange={setField('consent')}
            required
            className="w-3.5 h-3.5 mt-0.5 flex-shrink-0 accent-[var(--accent)] cursor-pointer"
          />
          <span>
            I have read and agree to the <a href="/privacy-policy" className="text-[var(--accent)] underline underline-offset-2">Privacy Policy</a> and{' '}
            <a href="/terms-conditions" className="text-[var(--accent)] underline underline-offset-2">Terms &amp; Conditions</a>.
          </span>
        </label>

        {status === STATUS.error && (
          <div className="text-center text-[13px] text-[var(--red)] bg-[var(--red)]/5 rounded-lg py-2" role="alert">
            Something went wrong. Please try again shortly.
          </div>
        )}

        <button
          type="submit"
          disabled={status === STATUS.loading}
          className="w-full py-3 rounded-lg bg-[var(--accent-btn)] hover:bg-[var(--accent-btn-hover)] text-white font-semibold text-sm transition-all flex items-center justify-center gap-2 mt-1 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {status === STATUS.loading ? 'Processing...' : <>{submitLabel}<HiArrowRight className="w-4 h-4" /></>}
        </button>

        <p className="flex items-center justify-center gap-1.5 text-center text-[12px] text-[var(--text-muted)] leading-relaxed">
          <HiLockClosed className="w-3.5 h-3.5 text-[var(--accent)] flex-shrink-0" />
          {trustText}
        </p>
      </form>
    </div>
  )
}
