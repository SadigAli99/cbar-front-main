import { StaticImageData } from 'next/image';

export interface CharacteristicImageInterface {
  imageFront: StaticImageData | string;
  imageBack: StaticImageData | string;
  color?: string;
  material?: string;
  metal?: string;
  size: string;
  nominal: string;
}
