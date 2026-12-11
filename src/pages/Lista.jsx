import { useState } from "react";

export default function Lista({ titulo, itens, mudar }) {
  const [texto, setTexto] = useState("");

  function adicionar(e) {
    e.preventDefault();
    const valor = texto.trim();
    if (valor && !itens.includes(valor)) mudar([...itens, valor]);
    setTexto("");
  }

  return (
    <>
      <div className="cabecalho"><h1>{titulo}</h1></div>
      <div className="card">
        <form className="cabecalho" onSubmit={adicionar}>
          <input placeholder="Novo item" value={texto} onChange={(e) => setTexto(e.target.value)} />
          <button className="botao">Adicionar</button>
        </form>
        <table><tbody>
          {itens.map((i) => (
            <tr key={i}><td>{i}</td><td><button className="botao-excluir" onClick={() => mudar(itens.filter((x) => x !== i))}>Excluir</button></td></tr>
          ))}
        </tbody></table>
      </div>
    </>
  );
}