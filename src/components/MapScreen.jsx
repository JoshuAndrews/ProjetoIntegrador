import { PHASES } from '../data/phases';
import Header from './Header';

export default function MapScreen({ completedPhases, onSelectPhase }) {
  const dots = PHASES.map((p) => {
    const done = completedPhases.includes(p.id);
    const cur =
      !done && (p.id === 1 || completedPhases.includes(p.id - 1));
    let cls = 'prog-dot';
    if (done) cls += ' done';
    else if (cur) cls += ' current';
    return <div key={p.id} className={cls} />;
  });

  return (
    <div className="map-screen">
      <Header title="PYQUEST" subtitle="Aprenda Python com blocos!" />
      <div className="progress-bar">{dots}</div>
      <h2>— Selecione a fase —</h2>
      <div className="phase-grid">
        {PHASES.map((p) => {
          const done = completedPhases.includes(p.id);
          const unlocked =
            p.id === 1 || completedPhases.includes(p.id - 1);
          let btnCls = 'phase-btn';
          if (done) btnCls += ' done';
          else if (!unlocked) btnCls += ' locked';

          return (
            <div
              key={p.id}
              className={btnCls}
              data-phase={p.id}
              role="button"
              tabIndex={unlocked ? 0 : -1}
              onClick={() => unlocked && onSelectPhase(p.id)}
              onKeyDown={(e) => {
                if (unlocked && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  onSelectPhase(p.id);
                }
              }}
            >
              <div
                className="phase-num"
                style={{ color: p.color, borderColor: `${p.color}44` }}
              >
                {p.id}
              </div>
              <div className="phase-info">
                <div className="phase-title">{p.title}</div>
                <div className="phase-desc">{p.desc}</div>
              </div>
              <div className="phase-status">
                {done ? '✓' : unlocked ? '▶' : '🔒'}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
