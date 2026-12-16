export default function Modal({ titulo, children }) {
  return (
    <div className="fundo-modal" role="dialog" aria-modal="true" aria-label={titulo}>
      <div className="card modal"><h2>{titulo}</h2>{children}</div>
    </div>
  );
}