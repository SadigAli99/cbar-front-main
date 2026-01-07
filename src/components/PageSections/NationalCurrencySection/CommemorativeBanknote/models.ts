import { StaticImageData } from 'next/image';

import { Slug } from '@/types/common';

export interface CommemorativeBanknoteInterface {
  id: number;
  title: string;
  image: StaticImageData | string;
  slug: Slug;
}
