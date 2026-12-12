'use client';

import { ProgramApplyProvider } from '@/components/partnerships/ProgramApply';

export function DetailShell({ children }) {
  return <ProgramApplyProvider>{children}</ProgramApplyProvider>;
}
