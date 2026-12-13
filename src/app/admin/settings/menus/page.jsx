import MenuVisibilityForm from './MenuVisibilityForm';
import { navVisibilityTree } from '@/lib/nav-visibility';
import { getNavHiddenState } from '@/lib/site-settings';

export const dynamic = 'force-dynamic';

export const metadata = { title: '메뉴 노출 | 사이트 설정 | 관리자' };

export default async function AdminMenuVisibilityPage() {
  const { keys, lockedKeys, ready, passwordReady } = await getNavHiddenState();

  return (
    <>
      <header className="adm-main__hd">
        <h1 className="adm-main__title">메뉴 노출</h1>
        <p className="adm-main__sub">
          공개 사이트 헤더의 대분류와 소메뉴를 숨기거나 다시 보이게 하고, 소메뉴에 비밀번호를 걸 수 있습니다.
          저장 즉시 국문·영문에 반영됩니다.
        </p>
      </header>

      {ready ? null : (
        <p className="adm-settings__feedback adm-settings__feedback--err" role="status">
          메뉴 노출을 저장할 데이터베이스 변경이 아직 적용되지 않았습니다. 변경을 적용한 뒤 이 화면을 다시
          열어 주세요.
        </p>
      )}

      {ready && !passwordReady ? (
        <p className="adm-settings__feedback adm-settings__feedback--err" role="status">
          비밀번호를 저장하려면 데이터베이스 변경을 적용한 뒤 이 화면을 다시 열어 주세요.
        </p>
      ) : null}

      <MenuVisibilityForm
        key={`${keys.join('\n')}::${lockedKeys.join('\n')}`}
        tree={navVisibilityTree()}
        initialHiddenKeys={keys}
        initialLockedKeys={lockedKeys}
        canSave={ready}
      />
    </>
  );
}
