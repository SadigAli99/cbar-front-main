import { AddressItem } from '@/components/ui/Footer/FooterContactBoxContainer/FooterContactBox/models';

export interface PhoneItem {
  id: number;
  title: string;
  contactNumber: string;
}

export interface ContactBoxProps {
  phones: PhoneItem[];
  address: AddressItem[];
  mail: string;
}
