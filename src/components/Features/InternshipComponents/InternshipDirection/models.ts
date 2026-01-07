export interface InternshipDirectionItemInterface {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface InternshipDirectionInterface {
  category: string;
  directions: InternshipDirectionItemInterface[];
}
