import { formatProposalReceipt, seoulYear } from '@/lib/collaboration-proposal';
import { getSupabaseAdmin } from '@/lib/supabase-admin';

export async function allocateProposalReceipt(date = new Date()) {
  const year = seoulYear(date);
  const supabase = getSupabaseAdmin();
  const { data, error } = await supabase.rpc('next_collaboration_proposal_seq', {
    target_year: year,
  });

  if (error || !Number.isInteger(data)) {
    console.error('collaboration proposal receipt failed', error?.code || 'error');
    const failure = new Error('receipt');
    failure.code = 'receipt';
    throw failure;
  }

  return formatProposalReceipt(year, data);
}
