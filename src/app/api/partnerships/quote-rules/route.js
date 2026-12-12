import { NextResponse } from 'next/server';
import { getQuoteRules } from '@/lib/program-quote-rules-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const { rules } = await getQuoteRules();
    return NextResponse.json(rules, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (error) {
    console.error('quote rules failed', error instanceof Error ? error.message : 'error');
    return NextResponse.json(
      { message: '견적 규칙을 불러오지 못했습니다.' },
      { status: 500 }
    );
  }
}
