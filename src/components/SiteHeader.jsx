import Header from '@/components/Header';
import { getNavHiddenState } from '@/lib/site-settings';

export default async function SiteHeader({ locale = 'ko' }) {
  const { keys } = await getNavHiddenState();
  return <Header locale={locale} hiddenNavKeys={keys} />;
}
