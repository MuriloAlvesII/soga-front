const BASE_URL = import.meta.env.VITE_API_URL || "https://soga-back.onrender.com";


export async function get(caminho) {
  const token = localStorage.getItem("token");

  const resposta = await fetch(BASE_URL + caminho, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token,
    },
  });

  if (resposta.ok === false) {
    const erro = await resposta.json();
    throw new Error(erro.detail);
  }

  const dados = await resposta.json();
  return dados;
}


export async function post(caminho, dados) {
  const token = localStorage.getItem("token");

  const resposta = await fetch(BASE_URL + caminho, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer " + token,
    },
    body: JSON.stringify(dados),
  });

  if (resposta.ok === false) {
    const erro = await resposta.json();
    throw new Error(erro.detail);
  }

  const dadosResposta = await resposta.json();
  return dadosResposta;
}


export async function remover(caminho) {
  const token = localStorage.getItem("token");

  const resposta = await fetch(BASE_URL + caminho, {
    method: "DELETE",
    headers: {
      "Authorization": "Bearer " + token,
    },
  });

  if (resposta.ok === false) {
    const erro = await resposta.json();
    throw new Error(erro.detail);
  }

  return resposta.json();
}