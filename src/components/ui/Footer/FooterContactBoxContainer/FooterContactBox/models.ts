export interface AddressItem {
  id: number;
  title: string;
  text: string;
  map?: string;
}

export interface FooterContactProps {
  textContact: string;
  address: AddressItem;
  textAdress: string;
}
