import React from 'react';

import InterviewsSpeechWrapper from '@/components/PageSections/MediaSection/InterviewsSpeechPage/InterviewsSpeechWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('interviewsSpeeches');
}
export default function Page() {
  return <InterviewsSpeechWrapper />;
}
