import NavPasswordForm from '@/components/NavPasswordForm';

export const metadata = {
  title: 'Password',
  robots: { index: false, follow: false },
};

export default function EnNavLockPage() {
  return <NavPasswordForm locale="en" />;
}
