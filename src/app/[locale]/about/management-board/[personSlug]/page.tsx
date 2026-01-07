import LeaderDetail from '@/components/PageSections/AboutSection/LeaderDetailPage/LeaderDetail/LeaderDetail';
import { getPageSeo } from '@/lib/seo';

type Params = { locale: string; personSlug: string };

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}
export default async function Page({ params }: { params: Promise<Params> }) {
  const { personSlug } = await params;
  return <LeaderDetail slug={personSlug} category="management-board" />;
}
