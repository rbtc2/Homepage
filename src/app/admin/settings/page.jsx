import { AdminHub } from '@/components/admin/AdminHub';
import { getHistoryEvents } from '@/lib/history';
import { getNavHiddenState, getSiteFooterSettings } from '@/lib/site-settings';

export const dynamic = 'force-dynamic';

export const metadata = { title: '개요 | 사이트 설정 | 관리자' };

function menuStatus(nav) {
  if (!nav?.ready) return '상태를 불러오지 못했습니다.';
  const hidden = nav.keys.length;
  const locked = nav.lockedKeys.length;
  if (hidden === 0 && locked === 0) return '모든 메뉴가 보입니다.';
  const parts = [];
  if (hidden > 0) parts.push(`숨긴 메뉴 ${hidden}개`);
  if (locked > 0) parts.push(`비밀번호 ${locked}개`);
  return parts.join(' · ');
}

export default async function AdminSettingsHubPage() {
  const [footer, nav, history] = await Promise.all([
    getSiteFooterSettings(),
    getNavHiddenState(),
    getHistoryEvents().catch(() => null),
  ]);

  return (
    <AdminHub
      title="사이트 설정"
      subtitle="사이트에 보이는 정보와 메뉴를 여기서 바꿉니다."
      links={[
        {
          href: '/admin/settings/account',
          title: '관리자 계정',
          status: '비밀번호 변경은 아직 열리지 않았습니다.',
          desc: '로그인 비밀번호를 바꿉니다.',
        },
        {
          href: '/admin/settings/site',
          title: '사이트 기본 정보',
          status: footer.signupApplicationUrl
            ? '회원가입 신청 링크가 연결되어 있습니다.'
            : '회원가입 신청 링크가 비어 있습니다.',
          desc: '푸터 주소·연락처와 회원가입 신청 링크를 바꿉니다.',
        },
        {
          href: '/admin/settings/menus',
          title: '메뉴 노출',
          status: menuStatus(nav),
          desc: '헤더 메뉴를 숨기거나 비밀번호를 겁니다.',
        },
        {
          href: '/admin/settings/history',
          title: '연혁',
          status: history ? `등록된 항목 ${history.length}개` : '항목을 불러오지 못했습니다.',
          desc: '단체 소개 연혁 페이지의 항목을 바꿉니다.',
        },
      ]}
    />
  );
}
