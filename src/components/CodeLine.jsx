import Slot from './Slot';

export default function CodeLine({
  line,
  lineNum,
  slots,
  correct,
  onRemoveSlot,
  onDropSlot,
}) {
  return (
    <div className={`code-line ${line.indent ? 'indent' : ''}`}>
      <span className="code-line-num">{lineNum}</span>
      {line.parts.map((part, i) => {
        if (part.kind === 'static') {
          return (
            <span key={`${lineNum}-s-${i}`} className="code-static">
              {part.text}
            </span>
          );
        }
        return (
          <Slot
            key={part.key}
            slotKey={part.key}
            slotData={slots[part.key]}
            expectedText={correct[part.key]}
            onRemove={onRemoveSlot}
            onDrop={onDropSlot}
          />
        );
      })}
    </div>
  );
}
