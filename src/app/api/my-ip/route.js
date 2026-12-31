import { NextResponse } from 'next/server';

// This tells you what IP the hosting runtime uses for outbound requests
export async function GET(req) {
  const r = await fetch('https://api.ipify.org?format=json');
  const data = await r.json();
  return NextResponse.json({
    outboundIP: data.ip,
    socketIP: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || null,
    forwarded: req.headers.get('x-forwarded-for'),
  });
}
