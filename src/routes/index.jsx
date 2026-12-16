import { useState } from "react";
import Header from "../components/Header";
import Login from "../pages/Login";
import Documentos from "../pages/Documentos";
import Lista from "../pages/Lista";
import { documentos, cadastros } from "../services/dados";

export default function AppRoutes() {
  const [usuario, setUsuario] = useState(null);
  const [pagina, setPagina] = useState("Documentos");
  const [docs, setDocs] = useState(documentos);
  const [listas, setListas] = useState(cadastros);

  if (!usuario) return <Login entrar={setUsuario} />;

  return (
    <>
      <Header usuario={usuario} paginas={["Documentos", ...Object.keys(listas)]} atual={pagina} ir={setPagina} sair={() => setUsuario(null)} />
      <main className="container">
        {pagina === "Documentos"
          ? <Documentos docs={docs} setDocs={setDocs} listas={listas} />
          : <Lista key={pagina} titulo={pagina} itens={listas[pagina]} mudar={(itens) => setListas({ ...listas, [pagina]: itens })} />}
      </main>
      <footer className="rodape">SOGA — Sistema de Organização e Gerenciamento de Arquivos</footer>
    </>
  );
}