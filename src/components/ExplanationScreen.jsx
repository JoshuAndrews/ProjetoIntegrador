import { getPhase } from '../data/phases';
import Header from './Header';

export default function ExplanationScreen({
  phaseId,
  onStart,
  onBack,
}) {
  const phase = getPhase(phaseId);
  if (!phase) return null;

  return (
    <div className="explanation-screen">
      <Header title={phase.title.toUpperCase()} />
      <div className="exp-card">
        <h2>{phase.explanation.title}</h2>
        {phase.explanation.items.map((it, i) =>
          it.type === 'p' ? (
            <p key={i}>{it.text}</p>
          ) : (
            <pre key={i}>{it.text}</pre>
          ),
        )}
      </div>
      <div className="btn-row">
        <button type="button" className="btn btn-check" onClick={onStart}>
          COMEÇAR ▶
        </button>
        <button
          type="button"
          className="btn btn-reset btn-back-style"
          onClick={onBack}
        >
          ← VOLTAR
        </button>
      </div>
    </div>
  );
}
