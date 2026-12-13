import HistoryTimeline from '@/components/history/HistoryTimeline';
import PageHeader from '@/components/PageHeader';
import {
  FALLBACK_HISTORY_EVENTS,
  getHistoryEvents,
  groupHistoryByYear,
} from '@/lib/history';
import { sectionHeader } from '@/lib/page-header';

export const metadata = {
  title: '연혁 | 국제인권연대 월드라이츠(WORLD RIGHTS)',
};

export const revalidate = 60;

export default async function HistoryPage() {
  let grouped = [];
  try {
    grouped = groupHistoryByYear(await getHistoryEvents());
  } catch {
    grouped = groupHistoryByYear(FALLBACK_HISTORY_EVENTS);
  }

  return (
    <main role="main">
      <PageHeader {...sectionHeader('history')} />

      <div className="hy-wrap">
        <HistoryTimeline grouped={grouped} locale="ko" />
      </div>
    </main>
  );
}
