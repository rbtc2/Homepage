'use client';

import { ProgramApplyButton } from '@/components/partnerships/ProgramApply';

export function ApplyButton({ locale, className, children }) {
  if (locale !== 'ko') {
    return (
      <button type="button" className={className}>
        {children}
      </button>
    );
  }

  return <ProgramApplyButton className={className}>{children}</ProgramApplyButton>;
}
