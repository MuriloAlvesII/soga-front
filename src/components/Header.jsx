import Sidebar from "./Sidebar";
import Button from "./button";

export default function Header({ usuario, sair, ...menu }) {
  return (
    <nav className="navbar">
      <span className="logo">SOGA</span>
      <Sidebar {...menu} />
      <div className="usuario">
        Olá, <b>{usuario.nome}</b> <span className="badge">{usuario.papel}</span>
        <Button variante="botao-contorno" onClick={sair}>Sair</Button>
      </div>
    </nav>
  );
}