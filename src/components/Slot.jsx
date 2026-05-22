import { TYPE_COLORS } from '../constants/typeColors';
import { guessType } from '../utils/guessType';

export default function Slot({
  slotKey,
  slotData,
  expectedText,
  onRemove,
  onDrop,
}) {
  const targetType = guessType(expectedText);
  const c = TYPE_COLORS[targetType] || TYPE_COLORS.var;

  const handleDragOver = (e) => {
    e.preventDefault();
    e.currentTarget.classList.add('dragover');
  };

  const handleDragLeave = (e) => {
    e.currentTarget.classList.remove('dragover');
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.currentTarget.classList.remove('dragover');
    const tidx = parseInt(e.dataTransfer.getData('tidx'), 10);
    if (!Number.isNaN(tidx)) onDrop(slotKey, tidx);
  };

  if (slotData) {
    const sc = TYPE_COLORS[slotData.type] || TYPE_COLORS.var;
    return (
      <div
        className="slot filled"
        data-key={slotKey}
        style={{
          background: sc.bg,
          borderColor: sc.border,
          color: sc.text,
        }}
        title="Clique para remover"
        onClick={() => onRemove(slotKey)}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        {slotData.text}
      </div>
    );
  }

  return (
    <div
      className="slot empty"
      data-key={slotKey}
      style={{
        background: `${c.bg}22`,
        borderColor: `${c.border}44`,
        color: `${c.text}44`,
      }}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      ?
    </div>
  );
}
