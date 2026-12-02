# SOGA-FRONT

Interface web do **SOGA — Sistema de Organização e Gestão de Arquivos**.

O `soga-front` é responsável pela interface, navegação, apresentação das informações e interação do usuário com o sistema. Ele se comunica com o `soga-back`, que por sua vez realiza a comunicação com o `soga-db`.

## Objetivo

O SOGA tem como objetivo melhorar a organização, o armazenamento e a recuperação de arquivos, proporcionando maior agilidade e eficiência na busca por documentos específicos.

O `soga-front` tem como foco permitir que o usuário utilize essas funcionalidades através de uma interface organizada e intuitiva.

## Responsabilidades

O `soga-front` será responsável por:

- Criar as telas do sistema.
- Organizar a navegação entre as telas.
- Criar componentes reutilizáveis.
- Exibir documentos e suas informações.
- Criar formulários para cadastro e alteração de informações.
- Permitir interação com documentos e arquivos digitais.
- Exibir usuários, perfis, setores e permissões.
- Exibir históricos e solicitações de acesso.
- Realizar requisições para o `soga-back`.
- Apresentar mensagens de sucesso, erro e validação.
- Manter a organização visual e a experiência do usuário.

## Tecnologias

O projeto será desenvolvido utilizando:

- React
- Vite
- JavaScript
- HTML
- CSS

Outras bibliotecas poderão ser adicionadas conforme a necessidade do projeto.

## Estrutura do projeto

```text
soga-front/
├── README.md
├── MANUAL-DESENVOLVIMENTO.md
├── .gitignore
├── package.json
├── package-lock.json
├── vite.config.js
├── index.html
│
├── public/
│
└── src/
    ├── assets/
    │   ├── images/
    │   └── icons/
    │
    ├── components/
    │   ├── Header/
    │   ├── Sidebar/
    │   ├── Button/
    │   └── Modal/
    │
    ├── pages/
    │   ├── Login/
    │   ├── Dashboard/
    │   ├── Documentos/
    │   ├── Usuarios/
    │   └── Permissoes/
    │
    ├── services/
    │   └── api.js
    │
    ├── routes/
    │   └── index.jsx
    │
    ├── styles/
    │
    ├── App.jsx
    └── main.jsx
```

## Arquitetura

O `soga-front` faz parte da arquitetura geral do SOGA:

```text
SOGA-FRONT
     ↓
SOGA-BACK
     ↓
SOGA-DB
     ↓
Banco de Dados
```

O Front **não deve acessar diretamente o banco de dados**.

A comunicação deve ocorrer através do `soga-back`, utilizando a API disponibilizada pelo projeto.

## Organização

As pastas do projeto são organizadas de acordo com suas responsabilidades.

- `pages/` → telas do sistema.
- `components/` → componentes reutilizáveis.
- `services/` → comunicação com o Back.
- `routes/` → rotas e navegação.
- `assets/` → imagens e ícones.
- `styles/` → estilos da aplicação.
- `public/` → arquivos públicos utilizados pela aplicação.

Os arquivos de configuração do React/Vite ficam na raiz do projeto.

## Integração com o SOGA-BACK

O Front deverá consumir os endpoints disponibilizados pelo `soga-back`.

Exemplo conceitual:

```text
Usuário
   ↓
SOGA-FRONT
   ↓
API / SOGA-BACK
   ↓
SOGA-DB
   ↓
Banco de Dados
```

O Front não deve conter regras de acesso direto ao SQLite ou à estrutura interna do banco.

### Repositórios relacionados

- **[soga-front](https://github.com/MuriloAlvesII/soga-frontend.git)** — interface, estética, aparência e experiência de uso do sistema.
- **[soga-back](https://github.com/MuriloAlvesII/soga-backend.git)** — integração entre o `soga-front` e o `soga-db`.
- **[soga-db](https://github.com/MuriloAlvesII/soga-db.git)** — API e banco de dados do sistema.

## Status

Em desenvolvimento.

## Projeto

**[SOGA — Sistema de Organização e Gestão de Arquivos](https://github.com/MuriloAlvesII/Sistema-de-Organizacao-e-Gerenciamento-de-Arquivos.git)**
