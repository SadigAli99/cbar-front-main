import { CoinMoneySlideInterface } from '@/components/Features/NationalCurrenciesComponents/CoinMoneySlide/models';
import { PaperMoneySlideInterface } from '@/components/Features/NationalCurrenciesComponents/PaperMoneySlide/models';

export interface CurrencyCirculationInterface {
  text: string;
  paperMoneys: PaperMoneySlideInterface[];
  metalMoneys: CoinMoneySlideInterface[];
}
