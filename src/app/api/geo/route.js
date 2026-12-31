import { NextResponse } from 'next/server';

/**
 * IP Geolocation — returns the user's country code.
 *
 * Vercel injects geo headers on every request, so no external API needed.
 * Header: x-vercel-ip-country → e.g. "PK", "GB", "US"
 */
export async function GET(req) {
  const country = req.headers.get('x-vercel-ip-country') || 'US';
  return NextResponse.json({ country_code: country }, { headers: corsHeaders() });
}

export async function OPTIONS() {
  return new Response(null, { status: 204, headers: corsHeaders() });
}

function corsHeaders() {
  return {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
}
