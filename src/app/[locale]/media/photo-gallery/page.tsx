import React from 'react';

import PhotoGalleryWrapper from '@/components/PageSections/MediaSection/PhotoGalleryPage/PhotoGalleryWrapper';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('photoGallery');
}
export default function Page() {
  return <PhotoGalleryWrapper />;
}
