import HistoryTimeline from '@/components/history/HistoryTimeline';
import PageHeader from '@/components/PageHeader';
import {
  FALLBACK_HISTORY_EVENTS,
  getHistoryEvents,
  groupHistoryByYear,
  localizeHistoryEvents,
} from '@/lib/history';
import { sectionHeader } from '@/lib/page-header';

export const metadata = {
  title: 'History | WORLD RIGHTS',
  description: 'The path of WORLD RIGHTS.',
};

export const revalidate = 60;

export default async function EnHistoryPage() {
  let grouped = [];
  try {
    grouped = groupHistoryByYear(localizeHistoryEvents(await getHistoryEvents(), 'en'));
  } catch {
    grouped = groupHistoryByYear(localizeHistoryEvents(FALLBACK_HISTORY_EVENTS, 'en'));
  }

  return (
    <main role="main">
      <PageHeader {...sectionHeader('history', 'en')} />

      <div className="hy-wrap">
        <HistoryTimeline grouped={grouped} locale="en" />
      </div>
    </main>
  );
}
