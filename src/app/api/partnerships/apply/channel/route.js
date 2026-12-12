import { NextResponse } from 'next/server';
import { deliverReplyChannel } from '@/lib/program-apply-notify';
import { validateReplyChannel } from '@/lib/program-apply';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: '안내 방법을 다시 선택해 주세요.' },
      { status: 400 }
    );
  }

  if (typeof body?.website === 'string' && body.website.trim()) {
    return NextResponse.json({ ok: true });
  }

  const { errors, value } = validateReplyChannel(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: '안내 방법을 다시 선택해 주세요.' },
      { status: 400 }
    );
  }

  try {
    await deliverReplyChannel(value);
  } catch (error) {
    console.error(
      error?.code === 'config' ? 'program apply is not configured' : 'program reply channel failed'
    );
    return NextResponse.json(
      { ok: false, message: '안내 방법을 전달하지 못했습니다. 다시 선택해 주세요.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
