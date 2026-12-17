import { useState } from "react";
import { cadastros } from "../services/dados";
import { post } from "../services/api";          

export default function Login({ entrar }) {
  const [cadastrando, setCadastrando] = useState(false);
  const [aviso, setAviso] = useState("");

  async function enviar(e) {                       
    e.preventDefault();
    const dados = Object.fromEntries(new FormData(e.target));

    if (cadastrando) {
      setAviso("Cadastro ainda não disponível por aqui — peça para um administrador criar sua conta.");
      return;
    }

    try {
      const resposta = await post("/auth/login", {   
        email: dados.email,
        senha: dados.senha,
      });

      localStorage.setItem("token", resposta.access_token); 

      entrar({
        nome: dados.email.split("@")[0], 
        papel: "Usuário",
      });
    } catch (erro) {
      setAviso(erro.message);           
    }
  }

  function trocar(e) {
    e.preventDefault();
    setCadastrando(!cadastrando);
    setAviso("");
  }

  return (
    <>
      <main style={{ flex: 1 }}>
        <form key={String(cadastrando)} className="card login" onSubmit={enviar}>
          <span className="logo">SOGA</span>
          <p>Sistema de Organização e Gerenciamento de Arquivos</p>

          {cadastrando && (
            <>
              <h2>Cadastro de Usuário</h2>
              <label htmlFor="nome">Nome Completo</label>
              <input id="nome" name="nome" placeholder="Ex: Maria Souza" required />
            </>
          )}

          <label htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" placeholder="maria@instituicao.gov.br" required />

          {cadastrando && (
            <>
              <label htmlFor="setor">Setor</label>
              <select id="setor" name="setor">
                {cadastros.Setores.map((s) => <option key={s}>{s}</option>)}
              </select>
              <label htmlFor="perfil">Perfil</label>
              <select id="perfil" name="perfil">
                <option>Administrador</option>
                <option>Servidor</option>
              </select>
            </>
          )}

          <label htmlFor="senha">{cadastrando ? "Criar Senha" : "Senha"}</label>
          <input id="senha" name="senha" type="password" minLength={6} placeholder="Mínimo 6 caracteres" required />

          {aviso && <div className="erro" role="status">{aviso}</div>}
          <button className="botao">{cadastrando ? "Cadastrar" : "Entrar"}</button>

          <p className="cadastro">
            {cadastrando ? "Já tem uma conta? " : "Não tem uma conta? "}
            <a href="#" onClick={trocar}>{cadastrando ? "Entrar" : "Cadastre-se"}</a>
          </p>
        </form>
      </main>
      <footer className="rodape">SOGA — Sistema de Organização e Gerenciamento de Arquivos</footer>
    </>
  );
}