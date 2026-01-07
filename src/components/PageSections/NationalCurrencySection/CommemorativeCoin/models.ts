import { StaticImageData } from 'next/image';

import { Slug } from '@/types/common';

export interface CommemorativeCoinInterface {
  id: number;
  title: string;
  image: StaticImageData | string;
  slug: Slug;
}
