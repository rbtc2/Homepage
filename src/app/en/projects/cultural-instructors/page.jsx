import EnPendingPage from '@/components/en/EnPendingPage';
import SourcePage from '@/app/(site)/projects/cultural-instructors/page';

export const metadata = { title: 'Migrant Women Cultural Instructor Program' };

export default function EnCulturalInstructorsProjectPage(props) {
  return (
    <EnPendingPage>
      <SourcePage {...props} />
    </EnPendingPage>
  );
}
