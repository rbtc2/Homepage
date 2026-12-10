import { getSupabaseAdmin } from '@/lib/supabase-admin';
import { normalizeClosedSlots } from '@/lib/program-closed-slots.mjs';

export async function listClosedSlots() {
  const { data, error } = await getSupabaseAdmin()
    .from('program_closed_slots')
    .select('kind, value');
  if (error) throw new Error(error.message);
  return normalizeClosedSlots(data);
}
