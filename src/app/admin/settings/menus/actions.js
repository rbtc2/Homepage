'use server';

import { cookies } from 'next/headers';
import { revalidatePath, updateTag } from 'next/cache';
import { ADMIN_SESSION_COOKIE, verifyAdminSession } from '@/lib/admin-session';
import { normalizeHiddenNavKeys } from '@/lib/nav-visibility';
import { getSupabaseAdmin } from '@/lib/supabase-admin';

export async function updateNavVisibility(hiddenKeys) {
  const raw = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (!(await verifyAdminSession(raw))) {
    throw new Error('관리자로 로그인한 뒤 다시 시도해 주세요.');
  }

  const navHidden = normalizeHiddenNavKeys(hiddenKeys);
  const { error } = await getSupabaseAdmin()
    .from('site_settings')
    .update({
      nav_hidden: navHidden,
      updated_at: new Date().toISOString(),
    })
    .eq('id', 1);

  if (error) {
    if (/nav_hidden/i.test(error.message)) {
      throw new Error('메뉴 노출 설정을 저장할 데이터베이스 변경이 아직 적용되지 않았습니다.');
    }
    throw new Error(error.message);
  }

  updateTag('site-nav');
  revalidatePath('/', 'layout');
  revalidatePath('/en', 'layout');
  revalidatePath('/admin/settings/menus');
}
