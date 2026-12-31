import { NextResponse } from 'next/server';

const API_KEY = process.env.FINANCIAL_MODELING_PREP_KEY || 'zcaP4Xo3p8vK45tdB1CnMuzOfGR0t9pn';
const BASE = 'https://financialmodelingprep.com/stable/news';

export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get('type') || 'crypto';
  const paths = { crypto: 'crypto-latest', stock: 'stock-latest', forex: 'forex-latest' };
  const path = paths[type] || paths.crypto;

  try {
    const response = await fetch(`${BASE}/${path}?page=0&limit=12&apikey=${API_KEY}`);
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
