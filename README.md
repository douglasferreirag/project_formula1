🏎️ Project Formula 1 API

API desenvolvida para gerenciamento e consulta de dados relacionados ao universo da Fórmula 1, construída com foco em performance, simplicidade e organização utilizando Node.js e Fastify.

📌 Sobre o Projeto

O Project Formula 1 API é uma aplicação backend que fornece endpoints para manipulação e consulta de informações de pilotos, equipes e estatísticas inspiradas na Fórmula 1.

Este projeto foi estruturado com base no boilerplate:

🔷 node-blue-boilerplate

⚙️ Tecnologias Utilizadas

🚀 Node.js

⚡ Fastify

🌐 @fastify/cors

📦 NPM (gerenciador de pacotes)

📁 Estrutura do Projeto

project_formula1/
│
├── src/
│   ├── controllers/
│   ├── services/
│   ├── repositories/
│   ├── routes/
│   └── server.ts
│
├── package.json
└── README.md

Como Executar o Projeto
1️⃣ Clone o repositório
git clone https://github.com/douglasferreirag/project_formula1.git
2️⃣ Acesse a pasta
cd project_formula1
3️⃣ Instale as dependências
npm install
📦 Dependências Instaladas
npm i fastify
npm i @fastify/cors
▶️ Rodando a aplicação
npm run start:dev

Ou em modo watch:

npm run start:watch
🌐 Endpoints (exemplo)
Método	Rota	Descrição
GET	/drivers	Lista todos os pilotos
GET	/teams	Lista todas as equipes
GET	/stats	Estatísticas gerais

(Ajuste conforme seus endpoints reais)

💡 Principais Características

⚡ Alta performance com Fastify

🧱 Arquitetura organizada (Controller, Service, Repository)

🔌 Fácil escalabilidade

🌍 Suporte a CORS

📦 Estrutura baseada em boas práticas

🧪 Exemplos de Uso
Requisição GET
curl http://localhost:3333/drivers
📌 Melhorias Futuras

 Integração com banco de dados

 Autenticação e autorização

 Testes automatizados

 Documentação com Swagger

👨‍💻 Autor

Desenvolvido por Douglas Gonçalves 🚀

GitHub: https://github.com/douglasferreirag

📄 Licença

Este projeto está sob a licença MIT.
