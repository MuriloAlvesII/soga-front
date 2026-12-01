# MANUAL DE DESENVOLVIMENTO B — SOGA-FRONT

## 1. Objetivo

Este documento define como o desenvolvimento do `soga-front` deve ser organizado.

O objetivo é evitar que cada integrante crie arquivos ou funcionalidades em locais diferentes, mantendo o projeto padronizado e facilitando a manutenção.

---

# 2. Estrutura geral

```text
soga-front/
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── routes/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── package.json
├── package-lock.json
├── vite.config.js
└── index.html
```

Cada parte possui uma responsabilidade específica.

---

# 3. `public/`

A pasta `public/` deve conter arquivos que precisam ser disponibilizados diretamente pela aplicação.

Exemplos:

```text
public/
├── favicon.ico
├── logo/
└── arquivos-estaticos/
```

Pode ser utilizada para arquivos estáticos que não precisam passar pelo processo de importação do React.

### Não colocar

Não utilizar essa pasta para componentes, páginas ou lógica da aplicação.

---

# 4. `src/`

A pasta `src/` contém o código principal da aplicação.

É dentro dela que ficará praticamente todo o desenvolvimento específico do SOGA.

```text
src/
├── assets/
├── components/
├── pages/
├── services/
├── routes/
├── styles/
├── App.jsx
└── main.jsx
```

---

# 5. `src/assets/`

Responsável pelos recursos visuais utilizados pela aplicação.

```text
assets/
├── images/
└── icons/
```

## `images/`

Deve conter imagens utilizadas pelo sistema.

Exemplos:

- logos;
- imagens de perfil;
- imagens institucionais;
- imagens utilizadas em páginas.

## `icons/`

Deve conter ícones utilizados na interface.

Exemplos:

- ícone de usuário;
- ícone de documento;
- ícone de busca;
- ícone de configurações.

---

# 6. `src/components/`

Contém componentes reutilizáveis da interface.

```text
components/
├── Header/
├── Sidebar/
├── Button/
└── Modal/
```

Um componente deve ser criado nessa pasta quando puder ser utilizado em mais de uma página ou quando representar uma parte independente da interface.

### Exemplos

`Header/`

```text
Header/
└── Header.jsx
```

Responsável pelo cabeçalho da aplicação.

`Sidebar/`

```text
Sidebar/
└── Sidebar.jsx
```

Responsável pelo menu lateral.

`Button/`

```text
Button/
└── Button.jsx
```

Botões reutilizáveis.

`Modal/`

```text
Modal/
└── Modal.jsx
```

Janelas modais reutilizáveis.

### Regra

Evitar colocar componentes que pertencem exclusivamente a uma única página nessa pasta.

---

# 7. `src/pages/`

Contém as telas principais do SOGA.

```text
pages/
├── Login/
├── Dashboard/
├── Documentos/
├── Usuarios/
└── Permissoes/
```

Cada funcionalidade principal deve possuir sua própria organização.

## `Login/`

Tela de autenticação do usuário.

Deve conter:

- formulário de login;
- campos de usuário/e-mail;
- campo de senha;
- botão de entrada;
- mensagens de erro.

## `Dashboard/`

Tela inicial após o login.

Deve apresentar informações resumidas do sistema.

Exemplos:

- quantidade de documentos;
- documentos recentes;
- solicitações pendentes;
- atalhos para funcionalidades.

## `Documentos/`

Principal área relacionada aos documentos.

Deve permitir, conforme os requisitos do sistema:

- listar documentos;
- pesquisar documentos;
- filtrar documentos;
- cadastrar documentos;
- visualizar documentos;
- editar informações;
- acessar arquivo digital;
- visualizar histórico;
- visualizar informações de localização;
- visualizar documentos relacionados.

Essa área deve refletir as informações de documentos definidas no `soga-db`.

## `Usuarios/`

Responsável pelas telas relacionadas aos usuários.

Pode conter:

- listagem de usuários;
- cadastro;
- edição;
- visualização;
- perfil;
- setor.

## `Permissoes/`

Responsável pelas funcionalidades relacionadas ao controle de acesso.

Pode conter:

- permissões;
- solicitações de acesso;
- aprovação/rejeição;
- visualização dos acessos de um documento.

---

# 8. `src/services/`

Responsável pela comunicação com o `soga-back`.

Exemplo:

```text
services/
└── api.js
```

O `api.js` poderá configurar a comunicação HTTP com a API.

Exemplo conceitual:

```text
Front
  ↓
api.js
  ↓
SOGA-BACK
  ↓
SOGA-DB
```

### Importante

O Front não deve acessar diretamente:

- SQLite;
- tabelas do banco;
- arquivos de banco;
- SQL.

Toda comunicação com os dados deve passar pela camada de Back/API definida pelo projeto.

---

# 9. `src/routes/`

Responsável pelas rotas e navegação da aplicação.

Exemplo:

```text
routes/
└── index.jsx
```

Deve definir quais páginas são acessadas por cada rota.

Exemplo conceitual:

```text
/login
/dashboard
/documentos
/documentos/:id
/usuarios
/permissoes
```

A estrutura exata dependerá da biblioteca de roteamento utilizada.

---

# 10. `src/styles/`

Responsável pelos estilos globais e padrões visuais da aplicação.

Pode conter:

- estilos globais;
- variáveis;
- tipografia;
- espaçamentos;
- estilos compartilhados.

Exemplo:

```text
styles/
├── global.css
├── variables.css
└── ...
```

A equipe deve evitar criar estilos globais desnecessários dentro das páginas.

---

# 11. `App.jsx`

É o componente principal da aplicação.

Ele pode ser responsável por reunir:

- rotas;
- componentes principais;
- estrutura geral da aplicação;
- providers, quando necessários.

A lógica específica de cada página não deve ser concentrada no `App.jsx`.

---

# 12. `main.jsx`

É o ponto de entrada da aplicação React.

Sua responsabilidade principal é inicializar o React e renderizar o `App`.

Não deve concentrar funcionalidades do sistema.

---

# 13. Arquivos de configuração

## `package.json`

Define:

- nome do projeto;
- scripts;
- dependências;
- configurações relacionadas ao projeto Node/React.

As dependências devem ser adicionadas utilizando o gerenciador de pacotes adotado pela equipe.

---

## `package-lock.json`

Registra as versões específicas das dependências instaladas.

Deve ser mantido atualizado junto com o `package.json`.

---

## `vite.config.js`

Contém configurações relacionadas ao Vite.

Alterações nesse arquivo devem ser feitas quando houver necessidade de configuração do ambiente de desenvolvimento ou build.

---

## `index.html`

É o HTML inicial utilizado pelo Vite para carregar a aplicação React.

Alterações devem ser feitas somente quando necessárias.

---

# 14. Relação com o SOGA-DB

O desenvolvimento do Front deve considerar as informações e funcionalidades existentes no sistema de banco de dados.

Exemplo:

```text
SOGA-DB
│
├── Usuário
├── Perfil
├── Setor
├── Documento
├── Categoria
├── Local físico
├── Arquivo digital
├── Histórico
├── Permissão
└── Solicitação de acesso
        │
        ↓
   SOGA-BACK
        │
        ↓
    SOGA-FRONT
```

Entretanto, as tabelas do banco **não devem ser copiadas diretamente como pastas do Front**.

O Front deve ser organizado de acordo com as funcionalidades e telas que o usuário utiliza.

---

# 15. Regra para criação de novos arquivos

Antes de criar um arquivo, identificar qual é a responsabilidade dele.

### É uma tela?

Colocar em:

```text
src/pages/
```

### É um componente reutilizável?

Colocar em:

```text
src/components/
```

### É comunicação com a API?

Colocar em:

```text
src/services/
```

### É uma rota?

Colocar em:

```text
src/routes/
```

### É uma imagem ou ícone?

Colocar em:

```text
src/assets/
```

### É um estilo global?

Colocar em:

```text
src/styles/
```

---

# 16. Regra de organização

Evitar colocar tudo dentro de uma única pasta.

Por exemplo, não fazer:

```text
src/
├── login.jsx
├── documentos.jsx
├── usuarios.jsx
├── api.js
├── header.jsx
├── sidebar.jsx
└── style.css
```

Preferir:

```text
src/
├── components/
├── pages/
├── services/
├── routes/
├── styles/
└── assets/
```

Isso facilita a manutenção e permite que diferentes integrantes trabalhem em partes diferentes do projeto.

---

# 17. Relação com Git

Cada funcionalidade deve ser desenvolvida em sua respectiva branch `feature`.

Exemplo:

```text
feature/login
feature/documentos
feature/usuarios
feature/permissoes
feature/dashboard
```

Após finalizar a funcionalidade:

```text
feature
   ↓
Pull Request
   ↓
develop
   ↓
testes
   ↓
main
```

A organização das branches deve seguir as regras definidas no projeto SOGA.

---

# 18. Regra geral para o desenvolvimento

Antes de desenvolver uma funcionalidade:

1. Identificar o que a funcionalidade precisa fazer.
2. Verificar quais dados são necessários.
3. Verificar se esses dados existem no `soga-db`.
4. Verificar quais endpoints serão disponibilizados pelo `soga-back`.
5. Criar ou utilizar a página correspondente.
6. Criar componentes reutilizáveis quando necessário.
7. Implementar a comunicação com a API.
8. Testar a funcionalidade.
9. Criar o Pull Request.

---

# 19. Objetivo da estrutura

A estrutura deve permitir que o projeto cresça sem perder organização.

A divisão principal é:

```text
PÁGINAS
   ↓
COMPONENTES
   ↓
SERVIÇOS/API
   ↓
SOGA-BACK
   ↓
SOGA-DB
```

Cada camada deve possuir sua própria responsabilidade.

**Não misturar responsabilidades entre as camadas.**