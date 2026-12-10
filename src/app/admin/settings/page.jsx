import { AdminHub } from '@/components/admin/AdminHub';

export const metadata = { title: '개요 | 사이트 설정 | 관리자' };

export default function AdminSettingsHubPage() {
  return (
    <AdminHub
      title="사이트 설정"
      subtitle="사이트에 보이는 정보와 메뉴를 여기서 바꿉니다."
      links={[
        {
          href: '/admin/settings/account',
          title: '관리자 계정',
          desc: '로그인 비밀번호를 바꿉니다.',
        },
        {
          href: '/admin/settings/site',
          title: '사이트 기본 정보',
          desc: '푸터 주소·연락처와 회원가입 신청 링크를 바꿉니다.',
        },
        {
          href: '/admin/settings/menus',
          title: '메뉴 노출',
          desc: '헤더 메뉴를 숨기거나 비밀번호를 겁니다.',
        },
        {
          href: '/admin/settings/history',
          title: '연혁',
          desc: '단체 소개 연혁 페이지의 항목을 바꿉니다.',
        },
      ]}
    />
  );
}
