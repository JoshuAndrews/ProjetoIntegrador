import Token from './Token';

export default function TokenBank({ tokens, usedTidx, onPlace }) {
  return (
    <div className="token-bank">
      {tokens.map((t) => (
        <Token
          key={t.tidx}
          token={t}
          used={usedTidx.has(t.tidx)}
          onPlace={onPlace}
        />
      ))}
    </div>
  );
}
