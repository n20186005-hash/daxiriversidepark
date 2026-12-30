import type { APIRoute } from 'astro';

export const prerender = false;

export const GET: APIRoute = () =>
  Response.json({ ok: false, error: 'weather-retired', forecast: 'https://www.cwa.gov.tw/V8/C/W/County/County.html?CID=68000' }, {
    status: 410,
    headers: { 'Cache-Control': 'no-store' },
  });
