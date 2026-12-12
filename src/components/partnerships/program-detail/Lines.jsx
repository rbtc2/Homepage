export function Lines({ lines, id, className }) {
  return (
    <h2 id={id} className={className}>
      {lines.map((line, index) => (
        <span key={line}>
          {index > 0 ? <br /> : null}
          {line}
        </span>
      ))}
    </h2>
  );
}
