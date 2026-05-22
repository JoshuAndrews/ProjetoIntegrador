import { getPhase } from '../data/phases';
import { TYPE_COLORS, TYPE_LABELS } from '../constants/typeColors';
import Header from './Header';
import CodeLine from './CodeLine';
import TokenBank from './TokenBank';

export default function ExerciseScreen({
  phaseId,
  currentExIdx,
  slots,
  usedTidx,
  shuffledTokens,
  feedback,
  wrongAnim,
  onRemoveSlot,
  onDropSlot,
  onPlaceToken,
  onCheck,
  onReset,
  onBack,
}) {
  const phase = getPhase(phaseId);
  if (!phase) return null;

  const ex = phase.exercises[currentExIdx];
  const types = [...new Set(ex.tokens.map((t) => t.type))];

  return (
    <div className="phase-screen">
      <Header title={phase.title.toUpperCase()} compact />
      <div className="progress-bar">
        {phase.exercises.map((_, i) => {
          let cls = 'prog-dot';
          if (i < currentExIdx) cls += ' done';
          else if (i === currentExIdx) cls += ' current';
          return <div key={i} className={cls} />;
        })}
      </div>
      <div className="question-card">
        <div className="question-label">
          EXERCÍCIO {currentExIdx + 1} / {phase.exercises.length}
        </div>
        <div className="question-text">{ex.question}</div>
      </div>
      <div className="drop-zone-label">▼ MONTE SEU CÓDIGO AQUI</div>
      <div
        id="drop-zone-main"
        className={`drop-zone-wrapper${wrongAnim ? ' wrong-anim' : ''}`}
      >
        {ex.lines.map((line, li) => (
          <CodeLine
            key={li}
            line={line}
            lineNum={li + 1}
            slots={slots}
            correct={ex.correct}
            onRemoveSlot={onRemoveSlot}
            onDropSlot={onDropSlot}
          />
        ))}
      </div>
      <div className="token-bank-label">
        ▼ BLOCOS DISPONÍVEIS — arraste ou clique
      </div>
      <TokenBank
        tokens={shuffledTokens}
        usedTidx={usedTidx}
        onPlace={onPlaceToken}
      />
      <div className="legend-row">
        {types.map((type) => {
          const c = TYPE_COLORS[type] || TYPE_COLORS.var;
          return (
            <span
              key={type}
              className="legend-item"
              style={{
                background: c.bg,
                borderColor: c.border,
                color: c.text,
              }}
            >
              {TYPE_LABELS[type] || type}
            </span>
          );
        })}
      </div>
      <div
        className={
          feedback === 'erro'
            ? 'feedback-msg error show'
            : 'feedback-msg'
        }
      >
        ✗ TENTE NOVAMENTE — VERIFIQUE A ORDEM!
      </div>
      <div className="btn-row">
        <button type="button" className="btn btn-check" onClick={onCheck}>
          ✓ VERIFICAR
        </button>
        <button type="button" className="btn btn-reset" onClick={onReset}>
          ↺ REINICIAR
        </button>
        <button
          type="button"
          className="btn btn-reset btn-back-style"
          onClick={onBack}
        >
          ← MAPA
        </button>
      </div>
    </div>
  );
}
