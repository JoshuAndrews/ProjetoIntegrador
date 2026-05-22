export default function WinOverlay({ winType }) {
  if (!winType) return null;

  const isPhase = winType === 'phase';

  return (
    <div className="win-overlay">
      <div className="win-card">
        <div className="trophy">{isPhase ? '🏆' : '⭐'}</div>
        <h2>{isPhase ? 'FASE COMPLETA!' : 'CORRETO!'}</h2>
        <p>{isPhase ? 'Você dominou essa fase!' : 'Próximo desafio...'}</p>
      </div>
    </div>
  );
}
