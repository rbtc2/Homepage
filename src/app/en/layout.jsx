import Footer from '@/components/Footer';
import SiteHeader from '@/components/SiteHeader';

export const metadata = {
  title: {
    default: 'WORLD RIGHTS',
    template: '%s | WORLD RIGHTS',
  },
};

export default function EnLayout({ children }) {
  return (
    <>
      <SiteHeader locale="en" />
      {children}
      <Footer locale="en" />
    </>
  );
}
