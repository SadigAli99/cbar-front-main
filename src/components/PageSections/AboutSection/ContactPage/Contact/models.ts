import { AddressItem } from '@/components/ui/Footer/FooterContactBoxContainer/FooterContactBox/models';

import { PhoneItem } from '../ContactBox/models';
import { RegionalOffice } from '../RegionalOfficesWrapper/RegionalOfficeCard/models';

export interface ContactInfo {
  contactMail: string;
  note: string;
  registrationTime: string;
  receptionSchedule: string;
  fileSize: string;
  map: string;
}

export interface ContactInterface {
  phones: PhoneItem[];
  contact: ContactInfo;
  addresses: AddressItem[];
  offices: RegionalOffice[];
}
