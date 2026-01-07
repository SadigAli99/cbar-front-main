import { StaticImageData } from 'next/image';

export interface ProtectItemInterface {
  id: number;
  title: string;
  description: string;
  images: {
    id: number;
    image: StaticImageData | string;
  }[];
}
