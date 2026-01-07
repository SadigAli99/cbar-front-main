import { StaticImageData } from 'next/image';

export interface Chairman {
  id: number;
  slug: string;
  image: StaticImageData;
  fullName: string;
  position: string;
  type: 1;
}
