// lib/getTranslations.ts
import { cache } from 'react';

export type Messages = Record<string, string>;

export const getTranslations = cache(async (locale: string): Promise<Messages> => {
  const base = process.env.API_BASE_URL!;
  const res = await fetch(`${base}/translates`, {
    headers: { 'Accept-Language': locale },
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error('Translates API cavab vermədi');
  return (await res.json()) as Messages;
});
