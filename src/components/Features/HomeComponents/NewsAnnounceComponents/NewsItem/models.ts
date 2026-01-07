import { StaticImageData } from 'next/image';

import type { AnnounceInterface } from '../AnnounceItem/models';

export interface NewsInterface extends AnnounceInterface {
  imageTitle?: string;
  imageAlt?: string;
  image?: StaticImageData;
  isFocused?: boolean;
}
