import { CurrencyFeaturesInterface } from '../CurrencyFeatures/models';
import { ProtectedElementInterface } from '../ProtectedElements/models';

export interface CheckCurrencyInterface {
  id: number;
  title: string;
  mainFeatures: CurrencyFeaturesInterface;
  protectionElements: ProtectedElementInterface;
  video: string;
}
