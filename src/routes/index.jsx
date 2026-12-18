import { useState } from "react";

import Header from "../components/Header";
import Login from "../pages/Login";
import Documentos from "../pages/Documentos";
import Lista from "../pages/Lista";
import CadastroLista from "../pages/CadastroLista";

import { cadastros } from "../services/dados";

const PAGINAS_API = [
  "Categorias",
  "Setores",
  "Locais Físicos",
];

export default function AppRoutes() {
  const [usuario, setUsuario] = useState(null);
  const [pagina, setPagina] = useState("Documentos");
  const [listas, setListas] = useState(cadastros);

  if (!usuario) {
    return <Login entrar={setUsuario} />;
  }

  const paginas = [
    "Documentos",
    ...Object.keys(listas),
  ];

  function mudarLista(itens) {
    setListas((atuais) => ({
      ...atuais,
      [pagina]: itens,
    }));
  }

  return (
    <>
      <Header
        usuario={usuario}
        paginas={paginas}
        atual={pagina}
        ir={setPagina}
        sair={() => setUsuario(null)}
      />

      <main className="container">
        {pagina === "Documentos" ? (
          <Documentos />
        ) : PAGINAS_API.includes(pagina) ? (
          <CadastroLista
            key={pagina}
            titulo={pagina}
          />
        ) : (
          <Lista
            key={pagina}
            titulo={pagina}
            itens={listas[pagina] ?? []}
            mudar={mudarLista}
          />
        )}
      </main>

      <footer className="rodape">
        SOGA — Sistema de Organização e Gerenciamento de Arquivos
      </footer>
    </>
  );
}