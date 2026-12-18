import { useState, useEffect } from "react";
import Modal from "../components/Modal";
import { get, post, remover } from "../services/api";

const NIVEL_LABEL = { PUBLICO: "Público", SETORIAL: "Setorial", RESTRITO: "Restrito" };
const NIVEL_CLASSE = { PUBLICO: "publico", SETORIAL: "setorial", RESTRITO: "restrito" };
const TIPOS = ["PDF", "DOCX", "XLSX", "Imagem", "Outro"];
const vazio = { nome: "", assunto: "", tipo: "PDF", nivel_acesso: "PUBLICO", id_setor: "", id_perfil: "", id_categoria: "" };

export default function Documentos() {
  const [docs, setDocs] = useState([]);
  const [setores, setSetores] = useState([]);
  const [perfis, setPerfis] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [busca, setBusca] = useState("");
  const [filtroSetor, setFiltroSetor] = useState("");
  const [filtroCategoria, setFiltroCategoria] = useState("");
  const [novo, setNovo] = useState(null);
  const [aberto, setAberto] = useState(null);
  const [erro, setErro] = useState("");

  useEffect(() => {
    carregarTudo();
  }, []);

  async function carregarTudo() {
    try {
      const [docsApi, setoresApi, perfisApi, categoriasApi] = await Promise.all([
        get("/documentos/"),
        get("/setores/"),
        get("/perfis/"),
        get("/categorias/"),
      ]);
      setDocs(docsApi);
      setSetores(setoresApi);
      setPerfis(perfisApi);
      setCategorias(categoriasApi);
    } catch (e) {
      setErro(e.message);
    }
  }

  const nomeSetor = (id) => setores.find((s) => s.id_setor === id)?.nome ?? "—";
  const nomeCategoria = (id) => categorias.find((c) => c.id_categoria === id)?.nome ?? "—";

  const visiveis = docs.filter((d) =>
    `${d.codigo} ${d.nome} ${d.assunto}`.toLowerCase().includes(busca.toLowerCase()) &&
    (!filtroSetor || d.id_setor === Number(filtroSetor)) &&
    (!filtroCategoria || d.id_categoria === Number(filtroCategoria)));

  async function salvar(e) {
    e.preventDefault();
    const numero = String(docs.length + 1).padStart(3, "0");
    const payload = {
      ...novo,
      codigo: `DOC-${new Date().getFullYear()}-${numero}`,
      ano: new Date().getFullYear(),
      id_setor: Number(novo.id_setor),
      id_perfil: Number(novo.id_perfil),
      id_categoria: Number(novo.id_categoria),
    };
    try {
      const criado = await post("/documentos/", payload);
      setDocs([...docs, criado]);
      setNovo(null);
      setErro("");
    } catch (e) {
      setErro(e.message);
    }
  }

  async function excluir(doc) {
    if (!window.confirm(`Excluir ${doc.codigo}?`)) return;
    try {
      await remover(`/documentos/${doc.id_documento}`);
      setDocs(docs.filter((d) => d.id_documento !== doc.id_documento));
    } catch (e) {
      setErro(e.message);
    }
  }

  const campo = (chave) => ({ value: novo[chave], required: true, onChange: (e) => setNovo({ ...novo, [chave]: e.target.value }) });

  return (
    <>
      <div className="cabecalho">
        <h1>Documentos Cadastrados</h1>
        <button className="botao" onClick={() => setNovo(vazio)}>+ Novo Documento</button>
      </div>

      {erro && <div className="erro" role="status">{erro}</div>}

      {novo && (
        <Modal titulo="Novo Documento">
          <form className="filtros" onSubmit={salvar}>
            <input placeholder="Nome" {...campo("nome")} />
            <input placeholder="Assunto" {...campo("assunto")} />
            <select {...campo("tipo")}>{TIPOS.map((t) => <option key={t}>{t}</option>)}</select>
            <select {...campo("id_setor")}>
              <option value="">Setor</option>
              {setores.map((s) => <option key={s.id_setor} value={s.id_setor}>{s.nome}</option>)}
            </select>
            <select {...campo("id_perfil")}>
              <option value="">Perfil</option>
              {perfis.map((p) => <option key={p.id_perfil} value={p.id_perfil}>{p.nome}</option>)}
            </select>
            <select {...campo("id_categoria")}>
              <option value="">Categoria</option>
              {categorias.map((c) => <option key={c.id_categoria} value={c.id_categoria}>{c.nome}</option>)}
            </select>
            <select {...campo("nivel_acesso")}>
              {Object.entries(NIVEL_LABEL).map(([valor, rotulo]) => <option key={valor} value={valor}>{rotulo}</option>)}
            </select>
            <button className="botao">Salvar documento</button>
            <button type="button" className="botao-contorno" onClick={() => setNovo(null)}>Cancelar</button>
          </form>
        </Modal>
      )}

      <div className="card filtros">
        <input placeholder="Buscar por código, nome ou assunto..." value={busca} onChange={(e) => setBusca(e.target.value)} />
        <select value={filtroSetor} onChange={(e) => setFiltroSetor(e.target.value)}>
          <option value="">Todos os setores</option>
          {setores.map((s) => <option key={s.id_setor} value={s.id_setor}>{s.nome}</option>)}
        </select>
        <select value={filtroCategoria} onChange={(e) => setFiltroCategoria(e.target.value)}>
          <option value="">Todas as categorias</option>
          {categorias.map((c) => <option key={c.id_categoria} value={c.id_categoria}>{c.nome}</option>)}
        </select>
      </div>

      <div className="tabela">
        <table>
          <thead><tr>{["Código", "Nome / Assunto", "Setor", "Categoria", "Nível acesso", "Status", "Ações"].map((t) => <th key={t}>{t}</th>)}</tr></thead>
          <tbody>
            {visiveis.map((d) => (
              <tr key={d.id_documento}>
                <td><b>{d.codigo}</b></td>
                <td>
                  <b>{d.nome}</b><small>{d.assunto}</small>
                  {aberto === d.id_documento && <small>Setor: {nomeSetor(d.id_setor)} / Acesso: {NIVEL_LABEL[d.nivel_acesso] ?? d.nivel_acesso}</small>}
                </td>
                <td>{nomeSetor(d.id_setor)}</td>
                <td><span className="badge">{nomeCategoria(d.id_categoria)}</span></td>
                <td><span className={`badge ${NIVEL_CLASSE[d.nivel_acesso] ?? ""}`}>{NIVEL_LABEL[d.nivel_acesso] ?? d.nivel_acesso}</span></td>
                <td>{d.status}</td>
                <td>
                  <button className="botao-contorno" onClick={() => setAberto(aberto === d.id_documento ? null : d.id_documento)}>Detalhes</button>
                  <button className="botao-excluir" onClick={() => excluir(d)}>Excluir</button>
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