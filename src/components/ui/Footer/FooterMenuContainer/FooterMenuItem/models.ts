import { MenuItem } from '@/lib/getHeaderData';

export interface LinkItem {
  id: number;
  title: string;
  url?: string;
}

export interface FooterLink {
  id: number;
  title: string;
  children: LinkItem[];
}

export interface FooterLinkProps {
  data: MenuItem;
  activeId: number | null;
  setActiveId: (id: number | null) => void;
}
