import { after, NextResponse } from 'next/server';
import {
  isProposalEmail,
  MAX_PROPOSAL_BYTES,
  normalizeProposalTypes,
  proposalContentType,
  PROPOSAL_TYPES,
  safeProposalFilename,
} from '@/lib/collaboration-proposal';
import { deliverCollaborationProposal, ensureNotifyConfig } from '@/lib/program-apply-notify';

function clip(value, max) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim().slice(0, max);
}

export async function POST(request) {
  let formData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, message: '제안 내용을 확인해 주세요.' },
      { status: 400 }
    );
  }

  if (clip(formData.get('website'), 200)) {
    return NextResponse.json({ ok: true });
  }

  const locale = formData.get('locale') === 'en' ? 'en' : 'ko';
  const types = normalizeProposalTypes(formData.getAll('types'));
  const organization = clip(formData.get('organization'), 120);
  const name = clip(formData.get('name'), 80);
  const phone = clip(formData.get('phone'), 40);
  const email = clip(formData.get('email'), 254);
  const consent = formData.get('consent') === 'yes';
  const errors = {};

  if (types.length === 0) errors.types = 'required';
  if (!organization) errors.organization = 'required';
  if (!name) errors.name = 'required';
  if (!isProposalEmail(email)) errors.email = 'required';
  if (!consent) errors.consent = 'required';

  const uploaded = formData.get('attachment');
  let attachment = null;
  if (uploaded && typeof uploaded !== 'string' && uploaded.size > 0) {
    const filename = safeProposalFilename(uploaded.name);
    const contentType = proposalContentType(filename);
    if (!contentType) {
      errors.attachment = 'type';
    } else if (uploaded.size > MAX_PROPOSAL_BYTES) {
      errors.attachment = 'size';
    } else {
      const content = Buffer.from(await uploaded.arrayBuffer());
      if (content.length > MAX_PROPOSAL_BYTES) {
        errors.attachment = 'size';
      } else {
        attachment = { filename, content, contentType };
      }
    }
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: '입력 내용을 다시 확인해 주세요.', errors },
      { status: 400 }
    );
  }

  try {
    ensureNotifyConfig();
  } catch (error) {
    console.error(
      error?.code === 'config'
        ? 'collaboration proposal is not configured'
        : 'collaboration proposal failed'
    );
    return NextResponse.json(
      { ok: false, message: '잠시 오류가 발생했습니다. 다시 시도해 주세요.' },
      { status: 500 }
    );
  }

  const typeLabels = types.map((id) => PROPOSAL_TYPES.find((type) => type.id === id)?.ko ?? id);
  const text = [
    '협업 제안이 도착했습니다.',
    '',
    `접수 언어: ${locale === 'en' ? 'English' : '한국어'}`,
    `협업 유형: ${typeLabels.join(', ')}`,
    `기업·기관·단체명: ${organization}`,
    `담당자: ${name}`,
    `연락처: ${phone || '없음'}`,
    `이메일: ${email}`,
    `첨부: ${attachment ? attachment.filename : '없음'}`,
  ].join('\n');

  after(async () => {
    try {
      await deliverCollaborationProposal({
        replyTo: email,
        subject: `[협업 제안] ${organization}`,
        text,
        attachments: attachment ? [attachment] : [],
      });
    } catch (error) {
      console.error('collaboration proposal mail failed', error?.code || 'error');
    }
  });

  return NextResponse.json({ ok: true });
}
