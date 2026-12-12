import QuoteRulesEditor from './QuoteRulesEditor';
import { getQuoteRules } from '@/lib/program-quote-rules-store';

export const dynamic = 'force-dynamic';
export const metadata = { title: '견적 규칙 | 프로그램 설정 | 관리자' };

export default async function QuoteRulesPage() {
  let initial = null;
  try {
    initial = await getQuoteRules();
  } catch (error) {
    console.error('quote rules admin load failed', error instanceof Error ? error.message : 'error');
  }

  return <QuoteRulesEditor initial={initial} />;
}
