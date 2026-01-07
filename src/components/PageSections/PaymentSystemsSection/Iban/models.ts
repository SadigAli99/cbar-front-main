import { FaqItemAccordionInterface } from '@/components/Features/FaqComponents/FaqItemAccordion/models';
import { FileCardInterface } from '@/components/ui/FileCard/models';

export interface IbanInterface {
  text: string;
  files: FileCardInterface[];
  faq: FaqItemAccordionInterface[];
}
