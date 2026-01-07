import HomePage from '@/components/PageSections/Home/HomePage';
import { getPageSeo } from '@/lib/seo';

export async function generateMetadata() {
  return await getPageSeo('home');
}

export default function Page() {
  return <HomePage />;
}
