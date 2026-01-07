import { FaqItemAccordionInterface } from '@/components/Features/FaqComponents/FaqItemAccordion/models';
import { DamagedMoneyInterface } from '@/components/Features/NationalCurrenciesComponents/DamagedMoneySample/models';
import { ExchangePointInterface } from '@/components/Features/NationalCurrenciesComponents/ExchangePoint/models';

export interface ChangingCurrencyInterface {
  text: string;
  examples: DamagedMoneyInterface[];
  exchangePoints: ExchangePointInterface[];
  identifyCounterfeitMoney: string;
  faq: FaqItemAccordionInterface[];
}
