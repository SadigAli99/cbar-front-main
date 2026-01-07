import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest, context: unknown) {
  // burada unknown-u konkret tipə cast edirik
  const { params } = context as { params: { path: string[] } };

  const locale = req.headers.get('accept-language') ?? 'az';
  const search = req.nextUrl.search;
  const baseUrl = process.env.API_BASE_URL!;

  const targetUrl = `${baseUrl}/${params.path.join('/')}${search}`;

  const res = await fetch(targetUrl, {
    headers: { 'Accept-Language': locale },
    cache: 'no-store',
  });

  if (!res.ok) {
    return NextResponse.json({ error: 'Failed to fetch data' }, { status: res.status });
  }

  // json nəticəsini də unknown tipinə salırıq
  const data: unknown = await res.json();

  return NextResponse.json(data);
}
