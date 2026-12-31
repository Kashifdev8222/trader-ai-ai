import { NextResponse } from 'next/server';

const KEY = process.env.FINNHUB_KEY || 'd8shhd1r01qq7apvngggd8shhd1r01qq7apvngh0';

// Simple in-memory cache for the function instance lifetime
const cache = new Map();
const CACHE_TTL = 30000; // 30 seconds server-side

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const endpoint = searchParams.get('endpoint') || 'quote';
  const symbol = searchParams.get('symbol') || 'AAPL';
  const cacheKey = `${endpoint}:${symbol}`;

  // Check in-memory cache (valid for this function instance)
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL) {
    return NextResponse.json(cached.data, { headers: corsHeaders() });
  }

  try {
    const url = `https://finnhub.io/api/v1/${endpoint}?symbol=${encodeURIComponent(symbol)}&token=${KEY}`;
    const r = await fetch(url);
    const data = await r.json();
    cache.set(cacheKey, { data, ts: Date.now() });
    return NextResponse.json(data, { headers: corsHeaders() });
  } catch (e) {
    return NextResponse.json({ error: e.message }, { status: 500, headers: corsHeaders() });
  }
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
