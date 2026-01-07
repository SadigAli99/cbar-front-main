import { StaticImageData } from 'next/image';

import { DetailItem } from '../LeaderMain/models';

export interface LeaderAsideProps {
  image: StaticImageData | string;
  fullName: string;
  details: DetailItem[];
}
