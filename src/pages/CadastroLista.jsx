import { useCallback, useEffect, useState } from "react";
import { get, post, remover } from "../services/api";

const CONFIG = {
  Categorias: {
    endpoint: "/categorias/",
    id: "id_categoria",
    campos: [
      { name: "nome", placeholder: "Novo item", required: true },
    ],
    payload: (form) => ({
      nome: form.nome.trim(),
      descricao: null,
    }),
    rotulo: (item) => item.nome,
  },

  Setores: {
    endpoint: "/setores/",
    id: "id_setor",
    campos: [
      { name: "nome", placeholder: "Novo item", required: true },
    ],
    payload: (form) => ({
      nome: form.nome.trim(),
      descricao: null,
    }),
    rotulo: (item) => item.nome,
  },

  "Locais Físicos": {
    endpoint: "/locais/",
    id: "id_local",
    campos: [
      { name: "sala", placeholder: "Sala", required: true },
      { name: "estante", placeholder: "Estante" },
      { name: "caixa", placeholder: "Caixa" },
      { name: "pasta", placeholder: "Pasta" },
    ],
    payload: (form) => ({
      sala: form.sala.trim(),
      estante: form.estante?.trim() || null,
      caixa: form.caixa?.trim() || null,
      pasta: form.pasta?.trim() || null,
    }),
    rotulo: (item) =>
      [item.sala, item.estante, item.caixa, item.pasta]
        .filter(Boolean)
        .join(" / "),
  },
};

export default function CadastroLista({ titulo }) {
  const config = CONFIG[titulo];

  const [itens, setItens] = useState([]);
  const [form, setForm] = useState({});
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);
  const [excluindo, setExcluindo] = useState(null);
  const [erro, setErro] = useState("");

  const carregar = useCallback(async () => {
    setCarregando(true);

    try {
      const dados = await get(config.endpoint);
      setItens(Array.isArray(dados) ? dados : []);
      setErro("");
    } catch (e) {
      setErro(e.message || "Não foi possível carregar os dados.");
    } finally {
      setCarregando(false);
    }
  }, [config]);

  useEffect(() => {
    carregar();
  }, [carregar]);

  async function adicionar(e) {
    e.preventDefault();

    const payload = config.payload(form);

    if (!payload[config.campos[0].name]) {
      setErro("Preencha os campos obrigatórios.");
      return;
    }

    setSalvando(true);
    setErro("");

    try {
      await post(config.endpoint, payload);

      setForm({});
      await carregar();
    } catch (e) {
      setErro(e.message || "Não foi possível adicionar o registro.");
    } finally {
      setSalvando(false);
    }
  }

  async function excluir(item) {
    const id = item[config.id];

    if (!window.confirm(`Deseja excluir ${config.rotulo(item)}?`)) {
      return;
    }

    setExcluindo(id);
    setErro("");

    try {
      await remover(`${config.endpoint}${id}`);

      setItens((atuais) =>
        atuais.filter((registro) => registro[config.id] !== id)
      );
    } catch (e) {
      setErro(e.message || "Não foi possível excluir o registro.");
    } finally {
      setExcluindo(null);
    }
  }

  return (
    <>
      <div className="cabecalho">
        <h1>{titulo}</h1>
      </div>

      <div className="card">
        <form className="cabecalho" onSubmit={adicionar}>
          {config.campos.map((campo) => (
            <input
              key={campo.name}
              name={campo.name}
              placeholder={campo.placeholder}
              aria-label={campo.placeholder}
              required={Boolean(campo.required)}
              value={form[campo.name] ?? ""}
              onChange={(e) =>
                setForm((atual) => ({
                  ...atual,
                  [campo.name]: e.target.value,
                }))
              }
            />
          ))}

          <button className="botao" type="submit" disabled={salvando}>
            {salvando ? "Adicionando..." : "Adicionar"}
          </button>
        </form>

        {erro && (
          <div className="erro" role="alert">
            {erro}
          </div>
        )}

        {carregando ? (
          <p>Carregando...</p>
        ) : (
          <table>
            <tbody>
              {itens.map((item) => (
                <tr key={item[config.id]}>
                  <td>{config.rotulo(item)}</td>

                  <td>
                    <button
                      className="botao-excluir"
                      type="button"
                      disabled={excluindo === item[config.id]}
                      onClick={() => excluir(item)}
                    >
                      {excluindo === item[config.id]
                        ? "Excluindo..."
                        : "Excluir"}
                    </button>
                  </td>
                </tr>
              ))}

              {!itens.length && (
                <tr>
                  <td colSpan="2">
                    Nenhum registro cadastrado.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
}