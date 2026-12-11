export default function Sidebar({ paginas, atual, ir }) {
  return paginas.map((p) => (
    <a key={p} href="#" className={p === atual ? "active" : ""} onClick={(e) => { e.preventDefault(); ir(p); }}>{p}</a>
  ));
}