import { ExchangeRateInterface } from '../ExchangeRate/models';
import { IndicatorInterface } from '../Indicators/models';
import { InflationInterface } from '../Inflation/models';
import { PercentageCorridorInterface } from '../PercentageCorridor/models';

export interface HeroSlideInterface {
  exchangeRate: ExchangeRateInterface[];
  percentageCorridor: PercentageCorridorInterface;
  inflation: InflationInterface;
  monetary: IndicatorInterface;
  bankingSector: IndicatorInterface;
}
