import { NextResponse } from 'next/server';
import { validateApplication } from '@/lib/program-apply';
import { getSupabaseAdmin } from '@/lib/supabase-admin';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: '신청 내용을 확인해 주세요.' },
      { status: 400 }
    );
  }

  if (typeof body?.website === 'string' && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const { errors, value } = validateApplication(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: '입력 내용을 다시 확인해 주세요.', errors },
      { status: 400 }
    );
  }

  try {
    const { error } = await getSupabaseAdmin().from('program_applications').insert({
      program: value.program,
      group_type: value.groupType,
      headcount: value.headcount,
      age_groups: value.ageGroups,
      region: value.region,
      venue: value.venue,
      preferred_date: value.preferredDate,
      organization: value.organization,
      applicant_name: value.name,
      phone: value.phone,
      email: value.email,
      note: value.note,
    });

    if (error) {
      console.error('program application insert failed', error.code);
      return NextResponse.json(
        { ok: false, message: '신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.' },
        { status: 500 }
      );
    }
  } catch {
    console.error('program application insert failed');
    return NextResponse.json(
      { ok: false, message: '신청을 접수하지 못했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
