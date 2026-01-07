import { Material } from '@/components/PageSections/NationalCurrencySection/CommemorativeCurrency/models';

import { CommemorativeCurrencyItem } from '../CommemorativeTable/models';

export interface RefundInvestList {
  materials: Material[];
  list: CommemorativeCurrencyItem[];
}

export interface RefundInterface {
  title: string;
  description: string;
  refundList: RefundInvestList;
}
