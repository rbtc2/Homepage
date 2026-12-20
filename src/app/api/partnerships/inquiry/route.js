import { NextResponse } from 'next/server';
import { formatSeoulStamp } from '@/lib/program-apply';
import { buildInquiryMail, inquiryMessage, isInquiryEmail } from '@/lib/program-inquiry';
import { deliverProgramInquiry, ensureNotifyConfig } from '@/lib/program-apply-notify';

export const maxDuration = 30;

function clip(value, max) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
}

export async function POST(request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: '문의 내용을 확인해 주세요.' },
      { status: 400 }
    );
  }

  if (clip(formData.get('website'), 200)) {
    return NextResponse.json({ ok: true });
  }

  const locale = clip(formData.get('locale'), 8) === 'en' ? 'en' : 'ko';
  const organization = clip(formData.get('organization'), 120);
  const name = clip(formData.get('name'), 80);
  const phone = clip(formData.get('phone'), 40);
  const email = clip(formData.get('email'), 254);
  const message = inquiryMessage(formData.get('message'));
  const consent = formData.get('consent') === 'yes';
  const errors = {};

  if (!name) errors.name = 'required';
  if (!isInquiryEmail(email)) errors.email = 'invalid';
  if (!message) errors.message = 'required';
  if (!consent) errors.consent = 'required';

  if (Object.keys(errors).length > 0) {
    const failMessage = errors.email === 'invalid'
      ? '이메일 주소를 올바르게 입력해 주세요. 예: name@example.com'
      : '입력 내용을 다시 확인해 주세요.';
    return NextResponse.json(
      { ok: false, message: failMessage, errors },
      { status: 400 }
    );
  }

  try {
    ensureNotifyConfig();
  } catch (error) {
    console.error(
      error?.code === 'config'
        ? 'program inquiry is not configured'
        : 'program inquiry failed'
    );
    return NextResponse.json(
      { ok: false, message: '문의를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    );
  }

  const mail = buildInquiryMail({
    receivedAt: formatSeoulStamp(),
    locale,
    organization,
    name,
    email,
    phone,
    message,
  });

  try {
    await deliverProgramInquiry({
      subject: mail.subject,
      text: mail.text,
      replyTo: email,
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: '문의를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
