export interface WorkingPaperItemInterface {
  id: number;
  title: string;
  articles: ArticleItem[];
}
export interface ArticleItem {
  id: number;
  slug: string;
  title: string;
  subTitle: string;
}
