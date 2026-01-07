export interface VolunteerItem {
  id: number;
  image: string;
  fullName: string;
  description: string;
}

export interface VolunteerModalProps {
  volunterItem: VolunteerItem;
  onClose: () => void;
}
