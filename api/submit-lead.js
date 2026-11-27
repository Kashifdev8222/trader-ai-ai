/**
 * Form submission → webactive-gb.php (Meridian AU hosting) → AffilixAPI
 *
 * Flow:
 *   Browser → /api/submit-lead (Vercel)
 *           → https://meridianc-au.com/webactive-gb.php
 *             (thin public entry — loads php-backend/bootstrap.php)
 *           → AffilixAPI
 *
 * The PHP backend sends the lead with the hosting server's fixed
 * whitelisted IP (server_ip in config.php) — we deliberately do NOT
 * forward the visitor's IP anymore.
 */

const PHP_ENDPOINT = 'https://meridianc-au.com/webactive-gb.php';
const OFFER_NAME = 'Theai-Trader-Site'; // ← Change per project
const OFFER_WEBSITE = 'https://theaitrader.ai/';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const { firstName, lastName, email, phone } = req.body;

    if (!firstName || !lastName || !email || !phone) {
      return res.status(400).json({ status: 'error', message: 'All fields are required.' });
    }

    console.log('[submit] Forwarding to:', PHP_ENDPOINT);

    // Honeypot fields (website, company) are intentionally NOT sent —
    // the PHP backend drops requests that contain them.
    const response = await fetch(PHP_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        firstName,
        lastName,
        email,
        phone,
        offerName: OFFER_NAME,
        offerWebsite: OFFER_WEBSITE,
      }),
    });

    const data = await response.json();

    console.log('[submit] PHP responded:', response.status, JSON.stringify(data));

    return res.status(200).json(data);
  } catch (err) {
    console.error('[submit] Error:', err.message);
    return res.status(500).json({
      status: 'error',
      message: 'Server error. Please try again later.',
    });
  }
}
