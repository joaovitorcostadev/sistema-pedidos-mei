# 📦 Sistema de Gestão de Pedidos para MEI

![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Express](https://img.shields.io/badge/Express-5.x-lightgrey)
![MongoDB](https://img.shields.io/badge/MongoDB-9.x-brightgreen)
![Vercel](https://img.shields.io/badge/Vercel-Deploy-black)

Sistema web simples e eficiente para controle de pedidos, desenvolvido como Projeto de Extensão (PEX) para curso de Análise e Desenvolvimento de Sistemas.

## 📋 Sobre o Projeto

Este sistema permite que pequenos comerciantes (MEI) possam gerenciar seus pedidos de forma intuitiva, com funcionalidades de:

- ✅ Cadastro de pedidos (cliente, produto, quantidade)
- ✅ Listagem de pedidos em tempo real
- ✅ Atualização de status (Em andamento → Concluído)
- ✅ Remoção de pedidos
- ✅ Filtros por status
- ✅ Estatísticas automáticas

## 🚀 Tecnologias Utilizadas

- **Backend:** Node.js + Express
- **Banco de Dados:** MongoDB Atlas (nuvem)
- **Frontend:** HTML5, CSS3, JavaScript Vanilla
- **Deploy:** Vercel
- **Versionamento:** Git/GitHub

## 📁 Estrutura do Projeto

sistema-pedidos-mei/
├── config/
│ └── db.js # Configuração da conexão MongoDB
├── models/
│ └── Pedido.js # Modelo de dados
├── public/
│ └── index.html # Interface do usuário
├── routes/
│ └── pedidos.js # Rotas da API
├── .env # Variáveis de ambiente (local)
├── .gitignore # Arquivos ignorados pelo Git
├── package.json # Dependências e scripts
├── server.js # Arquivo principal
└── vercel.json # Configuração para deploy

## 🛠️ Instalação e Uso Local

### Pré-requisitos

- Node.js 18+
- Conta no MongoDB Atlas
- Git

### Passo a Passo

1. **Clone o repositório**

```bash
git clone https://github.com/joaovitorcostadev/sistema-pedidos-mei.git
cd sistema-pedidos-mei
```

2. **Instale as dependências**

```bash
npm install
```

3. **Configure as variáveis de ambiente**

Crie um arquivo .env na raiz:

```bash
MONGO_URI=sua_string_de_conexao_do_mongodb_atlas
PORT=3000
```

4. **Inicie o servidor**

```bash
# Modo desenvolvimento
npx nodemon server.js
```

5. **Acesse a aplicação**
   Abra http://localhost:3000 no navegador
