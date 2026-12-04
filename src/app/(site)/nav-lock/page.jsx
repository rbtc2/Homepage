import NavPasswordForm from '@/components/NavPasswordForm';

export const metadata = {
  title: '비밀번호 확인',
  robots: { index: false, follow: false },
};

export default function NavLockPage() {
  return <NavPasswordForm locale="ko" />;
}
