export interface PostCardInterface {
  id: number;
  title: string;
  description: string;
  date: string;
  slug: string;
}
export interface PostCardProps {
  cardInfo: PostCardInterface;
  variant: string;
}
