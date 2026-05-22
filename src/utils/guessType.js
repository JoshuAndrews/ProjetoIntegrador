export function guessType(text) {
  if (!text) return 'var';
  if (['if', 'else', 'True', 'False'].includes(text)) return 'kw';
  if (['print', 'input'].includes(text)) return 'fn';
  if (['(', ')', ':'].includes(text)) return 'paren';
  if (['=', '==', '>', '<', '!=', '>=', '<='].includes(text)) return 'op';
  if (text.startsWith("f'") || text.startsWith('f"')) return 'fstr';
  if (text.startsWith("'") || text.startsWith('"')) return 'str';
  if (!Number.isNaN(parseFloat(text))) return 'num';
  return 'var';
}
