import { useState } from "react";
import Modal from "../components/Modal";

const classe = { "Público": "publico", Setorial: "setorial", Restrito: "restrito" };
const vazio = { nome: "", assunto: "", setor: "", categoria: "", nivel: "Público" };

export default function Documentos({ docs, setDocs, listas }) {
  const [busca, setBusca] = useState("");
  const [setor, setSetor] = useState("");
  const [categoria, setCategoria] = useState("");
  const [novo, setNovo] = useState(null);
  const [aberto, setAberto] = useState(null);

  const visiveis = docs.filter((d) =>
    `${d.codigo} ${d.nome} ${d.assunto}`.toLowerCase().includes(busca.toLowerCase()) &&
    (!setor || d.setor === setor) && (!categoria || d.categoria === categoria));

  function salvar(e) {
    e.preventDefault();
    const numero = Math.max(0, ...docs.map((d) => Number(d.codigo.slice(-3)))) + 1;
    setDocs([...docs, { ...novo, codigo: `DOC-2026-${String(numero).padStart(3, "0")}`, status: "Ativo" }]);
    setNovo(null);
  }

  function excluir(codigo) {
    if (window.confirm(`Excluir ${codigo}?`)) setDocs(docs.filter((d) => d.codigo !== codigo));
  }

  const campo = (chave) => ({ value: novo[chave], required: true, onChange: (e) => setNovo({ ...novo, [chave]: e.target.value }) });
  const opcoes = (itens) => itens.map((i) => <option key={i}>{i}</option>);

  return (
    <>
      <div className="cabecalho">
        <h1>Documentos Cadastrados</h1>
        <button className="botao" onClick={() => setNovo(vazio)}>+ Novo Documento</button>
      </div>

      {novo && (
        <Modal titulo="Novo Documento">
          <form className="filtros" onSubmit={salvar}>
            <input placeholder="Nome" {...campo("nome")} />
            <input placeholder="Assunto" {...campo("assunto")} />
            <select {...campo("setor")}><option value="">Setor</option>{opcoes(listas.Setores)}</select>
            <select {...campo("categoria")}><option value="">Categoria</option>{opcoes(listas.Categorias)}</select>
            <select {...campo("nivel")}>{opcoes(Object.keys(classe))}</select>
            <button className="botao">Salvar documento</button>
            <button type="button" className="botao-contorno" onClick={() => setNovo(null)}>Cancelar</button>
          </form>
        </Modal>
      )}

      <div className="card filtros">
        <input placeholder="Buscar por código, nome ou assunto..." value={busca} onChange={(e) => setBusca(e.target.value)} />
        <select value={setor} onChange={(e) => setSetor(e.target.value)}><option value="">Todos os setores</option>{opcoes(listas.Setores)}</select>
        <select value={categoria} onChange={(e) => setCategoria(e.target.value)}><option value="">Todas as categorias</option>{opcoes(listas.Categorias)}</select>
      </div>

      <div className="tabela">
        <table>
          <thead><tr>{["Código", "Nome / Assunto", "Setor", "Categoria", "Nível acesso", "Status", "Ações"].map((t) => <th key={t}>{t}</th>)}</tr></thead>
          <tbody>
            {visiveis.map((d) => (
              <tr key={d.codigo}>
                <td><b>{d.codigo}</b></td>
                <td><b>{d.nome}</b><small>{d.assunto}</small>{aberto === d.codigo && <small>Setor: {d.setor} / Acesso: {d.nivel}</small>}</td>
                <td>{d.setor}</td>
                <td><span className="badge">{d.categoria}</span></td>
                <td><span className={`badge ${classe[d.nivel]}`}>{d.nivel}</span></td>
                <td>{d.status}</td>
                <td>
                  <button className="botao-contorno" onClick={() => setAberto(aberto === d.codigo ? null : d.codigo)}>Detalhes</button>
                  <button className="botao-excluir" onClick={() => excluir(d.codigo)}>Excluir</button>
                </td>
              </tr>
            ))}
            {!visiveis.length && <tr><td colSpan="7">Nenhum documento encontrado.</td></tr>}
          </tbody>
        </table>
      </div>
    </>
  );
}