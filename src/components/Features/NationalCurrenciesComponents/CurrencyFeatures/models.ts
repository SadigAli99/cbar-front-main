import { CharacteristicImageInterface } from '../CharacteristicImageBox/models';

export interface CurrencyFeaturesInterface {
  description?: string;
  characteristics: {
    id: number;
    label: string;
    value: string;
  }[];
  characteristicImage: CharacteristicImageInterface;
}
