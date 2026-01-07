import { NextResponse } from 'next/server';

import {
  ExchangeRateListInterface,
  ListItemInterface,
} from '@/components/Features/ExchangeRateComponents/ExchangeRateList/models';

// ⭐ Safe normalize (only string/number)
const norm = (v: unknown): string => {
  if (v == null) return '';
  if (typeof v === 'string' || typeof v === 'number') {
    return String(v).toUpperCase().trim();
  }
  return '';
};

// ⭐ Safe number formatting
const formatNumber = (v: unknown): string => {
  if (v == null) return '';
  if (typeof v === 'number') return String(v).replace(',', '.');
  if (typeof v === 'string') return v.replace(',', '.');
  return '';
};

// ⭐ XML format generator
function toXML(data: ListItemInterface[], dateStr: string) {
  const metals = ['XPD', 'XPT', 'XAG', 'XAU'];

  const bankMetals = data.filter((x) => metals.includes(norm(x.code)));
  const foreignCurrencies = data.filter((x) => !metals.includes(norm(x.code)));

  const makeValute = (x: ListItemInterface) => `
  <Valute Code="${x.code}">
    <Nominal>1</Nominal>
    <Name>${x.exchange}</Name>
    <Value>${formatNumber(x.course)}</Value>
  </Valute>`;

  return `<?xml version="1.0" encoding="UTF-8"?>
<ValCurs Date="${dateStr}"
         Name="AZN məzənnələri"
         Description="Azərbaycan Respublikası Mərkəzi Bankının ${dateStr} tarixdən etibarən xarici valyutaların və bank metallarının Azərbaycan manatına qarşı rəsmi məzənnələri bülleteni">

  <ValType Type="Bank metalları">
    ${bankMetals.map(makeValute).join('')}
  </ValType>

  <ValType Type="Xarici valyutalar">
    ${foreignCurrencies.map(makeValute).join('')}
  </ValType>

</ValCurs>`;
}

// ⭐ Route handler
export async function GET(req: Request, context: unknown) {
  const { params } = context as { params: { locale: string; date: string } };

  const cleanDate = params.date.replace('.xml', '');

  const base = process.env.API_BASE_URL;
  const url = `${base}/Currency/exchange-rate-list?Date=${cleanDate}`;

  let list: ListItemInterface[] = [];

  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (res.ok) {
      const data = (await res.json()) as ExchangeRateListInterface;
      list = data?.list ?? [];
    }
  } catch (error) {
    console.log('❗ API Error:', error);
  }

  const xml = toXML(list, cleanDate);

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
}
