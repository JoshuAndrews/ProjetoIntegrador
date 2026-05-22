import { TYPE_COLORS } from '../constants/typeColors';

export function tokenStyle(type, dim = false) {
  const c = TYPE_COLORS[type] || TYPE_COLORS.var;
  const a = dim ? '55' : '';
  return {
    background: `${c.bg}${a}`,
    border: `3px solid ${c.border}${dim ? '44' : ''}`,
    color: `${c.text}${a}`,
  };
}
