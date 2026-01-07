import { StaticImageData } from 'next/image';

import { ProtectItemInterface } from '../ProtectItemAccordion/models';

export interface ElementInterface {
  id: number;
  protectImage: StaticImageData | string;
  protectItems: ProtectItemInterface[];
}
export interface ProtectedElementInterface {
  descriptions: string;
  elements: ElementInterface[];
}
