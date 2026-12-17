import ProgramDocumentsEditor from './ProgramDocumentsEditor';
import { listProgramDocumentsAdmin } from '@/lib/program-documents';

export const dynamic = 'force-dynamic';
export const metadata = { title: '프로그램 관리 | 프로그램 설정 | 관리자' };

export default async function ProgramManagePage() {
  const loaded = await listProgramDocumentsAdmin();

  return (
    <ProgramDocumentsEditor
      programs={loaded.programs}
      ready={loaded.ready}
      loadMessage={loaded.message}
    />
  );
}
