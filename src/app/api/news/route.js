import { NextResponse } from 'next/server';

const API_KEY = process.env.FINNHUB_KEY || 'd8shhd1r01qq7apvngggd8shhd1r01qq7apvngh0';
const BASE = 'https://finnhub.io/api/v1/news';
const CATEGORIES = { crypto: 'crypto', stock: 'stock', forex: 'forex' };

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type') || 'crypto';
  const category = CATEGORIES[type] || CATEGORIES.crypto;

  try {
    const response = await fetch(`${BASE}?category=${category}&token=${API_KEY}`);
    const data = await response.json();
    return NextResponse.json(data, { headers: corsHeaders() });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500, headers: corsHeaders() });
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
