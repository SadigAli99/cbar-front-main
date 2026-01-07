import React from 'react';

import VideoGalleryWrapper from '@/components/PageSections/MediaSection/VideoGalleryPage/VideoGalleryWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('videoGallery');
}
export default function Page() {
  return <VideoGalleryWrapper />;
}
