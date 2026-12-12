'use client';

import { ProgramApplyProvider } from '@/components/partnerships/ProgramApply';
import { DurationProvider } from '@/components/partnerships/program-detail/Duration';

export function DetailShell({ children }) {
  return (
    <ProgramApplyProvider>
      <DurationProvider>{children}</DurationProvider>
    </ProgramApplyProvider>
  );
}
