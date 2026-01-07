import { FaqItemAccordionInterface } from '@/components/Features/FaqComponents/FaqItemAccordion/models';

export interface AniPaymentSystemInterface {
  text: string;
  moduls: {
    id: number;
    slug: string;
    title: string;
    short_description: string;
  }[];
  integratedOrganizations: {
    title: string;
    text: string;
  };
  faqSection: {
    title: string;
    faq: FaqItemAccordionInterface[];
  };
}
