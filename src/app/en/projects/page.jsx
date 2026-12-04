import EnPendingPage from '@/components/en/EnPendingPage';
import SourcePage from '@/app/(site)/projects/page';

export const metadata = { title: 'Ongoing projects' };

export default function EnProjectsPage(props) {
  return (
    <EnPendingPage>
      <SourcePage {...props} />
    </EnPendingPage>
  );
}
