import { StaticImageData } from 'next/image';

export interface AnniversaryCoinInterface {
  title: string;
  description: string;
  image: StaticImageData | string;
}
