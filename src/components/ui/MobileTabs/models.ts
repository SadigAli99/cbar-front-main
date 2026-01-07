import { FaqCategory } from '@/components/PageSections/FaqSection/Faq/models';

export interface MobileTabInterface {
  tabs: FaqCategory[];
  activeId: number;
  onTabClick: (id: number) => void;
}
