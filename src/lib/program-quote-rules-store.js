import { getSupabaseAdmin } from '@/lib/supabase-admin';
import { DEFAULT_QUOTE_RULES, prepareQuoteRules } from '@/lib/program-quote-rules.mjs';

function missingRulesTable(error) {
  return /program_quote_rules/i.test(error?.message ?? '');
}

export async function getQuoteRules() {
  const { data, error } = await getSupabaseAdmin()
    .from('program_quote_rules')
    .select('rules')
    .eq('id', 1)
    .maybeSingle();
  if (error) {
    if (missingRulesTable(error)) {
      return { rules: structuredClone(DEFAULT_QUOTE_RULES), persisted: false };
    }
    throw new Error(error.message);
  }
  if (!data?.rules) {
    return { rules: structuredClone(DEFAULT_QUOTE_RULES), persisted: false };
  }
  const prepared = prepareQuoteRules(data.rules);
  if (!prepared.ok) {
    return {
      rules: structuredClone(DEFAULT_QUOTE_RULES),
      persisted: true,
      editorRules: data.rules,
    };
  }
  return { rules: prepared.rules, persisted: true };
}

export async function saveQuoteRules(rules) {
  const prepared = prepareQuoteRules(rules);
  if (!prepared.ok) throw new Error(prepared.error);
  const { error } = await getSupabaseAdmin()
    .from('program_quote_rules')
    .upsert(
      {
        id: 1,
        rules: prepared.rules,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );
  if (error) {
    if (missingRulesTable(error)) {
      throw new Error('견적 규칙을 저장할 데이터베이스 변경이 아직 적용되지 않았습니다.');
    }
    throw new Error(error.message);
  }
  return prepared.rules;
}
