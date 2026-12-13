'use server';

import { revalidatePath, revalidateTag } from 'next/cache';
import { getSupabaseAdmin } from '@/lib/supabase-admin';
import { resolveSignupApplicationHref } from '@/lib/site-settings';

function normalizeSignupApplicationUrl(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return '';
  const href = resolveSignupApplicationHref(s);
  if (!href) {
    throw new Error('회원가입 신청 링크는 https:// 또는 http:// 로 시작하는 올바른 주소여야 합니다.');
  }
  return href;
}

export async function updateSiteFooterSettings({
  officeAddress,
  representativeName,
  mainPhone,
  faxNumber,
  signupApplicationUrl,
}) {
  const row = {
    id: 1,
    office_address: String(officeAddress ?? '').trim(),
    representative_name: String(representativeName ?? '').trim(),
    main_phone: String(mainPhone ?? '').trim(),
    fax_number: String(faxNumber ?? '').trim(),
    signup_application_url: normalizeSignupApplicationUrl(signupApplicationUrl),
    updated_at: new Date().toISOString(),
  };

  const { id, ...fields } = row;
  const { error } = await getSupabaseAdmin()
    .from('site_settings')
    .update(fields)
    .eq('id', id);

  if (error) throw new Error(error.message);

  revalidateTag('site-footer');
  revalidatePath('/', 'layout');
  revalidatePath('/member');
}
