import VacancyDetail from '@/components/PageSections/CareerSection/VacancyDetail/VacancyDetail';
import { getPageSeo } from '@/lib/seo';

type Params = { locale: string; detail: string };

export async function generateMetadata() {
  return await getPageSeo('test', 'Details-test');
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { detail } = await params;
  return <VacancyDetail slug={detail} />;
}
