export default function Header({ title, subtitle, compact }) {
  return (
    <div className="header" style={compact ? { marginBottom: 14 } : undefined}>
      <h1 style={compact ? { fontSize: 10 } : undefined}>{title}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </div>
  );
}
