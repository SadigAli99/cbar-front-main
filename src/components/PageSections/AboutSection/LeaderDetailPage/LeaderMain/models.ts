export interface ContactItem {
  id: number;
  title: string;
  description: string;
}

export interface DetailItem {
  id: number;
  title: string;
  description: string;
}

export interface LeaderMainProps {
  fullName: string;
  position: string;
  contacts: ContactItem[];
  details: DetailItem[];
}
