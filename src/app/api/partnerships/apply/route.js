import { after, NextResponse } from 'next/server';
import { deliverApplication, ensureNotifyConfig, readQuotePdf } from '@/lib/program-apply-notify';
import { validateApplication, venueHeadcountError } from '@/lib/program-apply';
import {
  CLOSED_DATE_MESSAGE,
  preferredDatesBlock,
  seoulTodayIso,
} from '@/lib/program-closed-slots.mjs';
import { listCalendarRules } from '@/lib/program-closed-slots-store';
import { getQuoteRules } from '@/lib/program-quote-rules-store';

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

  if (value.preferredDate.length > 0) {
    let slots;
    try {
      slots = await listCalendarRules();
    } catch (error) {
      console.error('closed dates check failed', error instanceof Error ? error.message : 'error');
      return NextResponse.json(
        { ok: false, message: '일정을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.' },
        { status: 400 }
      );
    }
    if (preferredDatesBlock(value.preferredDate, slots, seoulTodayIso())) {
      return NextResponse.json(
        {
          ok: false,
          message: '입력 내용을 다시 확인해 주세요.',
          errors: { preferredDate: CLOSED_DATE_MESSAGE },
        },
        { status: 400 }
      );
    }
  }

  const quotePdf = readQuotePdf(body?.quotePdf);
  if (!quotePdf) {
    return NextResponse.json(
      { ok: false, message: '잠시 오류가 발생했습니다, 다시 시도해주세요.' },
      { status: 400 }
    );
  }

  let rules;
  try {
    rules = (await getQuoteRules()).rules;
  } catch (error) {
    console.error('quote rules check failed', error instanceof Error ? error.message : 'error');
    return NextResponse.json(
      { ok: false, message: '견적을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 400 }
    );
  }

  const capMessage = venueHeadcountError(value, rules);
  if (capMessage) {
    return NextResponse.json(
      {
        ok: false,
        message: '입력 내용을 다시 확인해 주세요.',
        errors: { headcount: capMessage },
      },
      { status: 400 }
    );
  }

  try {
    ensureNotifyConfig();
  } catch (error) {
    console.error(
      error?.code === 'config' ? 'program apply is not configured' : 'program apply failed'
    );
    return NextResponse.json(
      { ok: false, message: '잠시 오류가 발생했습니다, 다시 시도해주세요.' },
      { status: 500 }
    );
  }

  const issuedOn = body?.issuedOn;
  after(async () => {
    try {
      await deliverApplication(value, issuedOn, quotePdf, rules);
    } catch (error) {
      console.error('program apply mail failed', error?.code || 'error');
    }
  });

  return NextResponse.json({ ok: true });
}
