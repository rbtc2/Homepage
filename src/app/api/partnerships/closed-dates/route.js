import { NextResponse } from 'next/server';
import { listCalendarRules } from '@/lib/program-closed-slots-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const slots = await listCalendarRules();
    return NextResponse.json(slots, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('closed dates failed', error instanceof Error ? error.message : 'error');
    return NextResponse.json(
      { message: '일정을 불러오지 못했습니다.' },
      { status: 500 }
    );
  }
}
