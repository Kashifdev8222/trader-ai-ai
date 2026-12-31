// Visitor country detection, shared by every phone form.
// Single cached request per page load (ipwho.is, 4s timeout).
// Mirrors the starlightbitvox-au.com implementation.

let countryPromise = null

export function detectCountry() {
  if (!countryPromise) {
    countryPromise = fetch('https://ipwho.is/', { signal: AbortSignal.timeout(4000) })
      .then((r) => r.json())
      .then((d) => (typeof d?.country_code === 'string' ? d.country_code.toLowerCase() : ''))
      .catch(() => '')
  }
  return countryPromise
}
