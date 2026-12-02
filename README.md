# TechOS — Sistema de Gestão de Ordens de Serviço

Aplicação web full-stack para gestão de **clientes**, **equipamentos** e **ordens de serviço (OS)** em assistências técnicas, cobrindo autenticação de utilizadores, registo de ativos, abertura e atualização de estados de OS e consulta de relatórios.

## Stack Tecnológica
- **Frontend:** HTML5, CSS3 e JavaScript (`public/index.html`, `public/style.css`, `public/app.js`)
- **Backend:** Node.js + Express (API RESTful na porta `3000`)
- **Base de Dados:** MySQL (`techos_db`)
- **Autenticação e Segurança:** JWT (`jsonwebtoken`) e hash de senhas (`bcryptjs`)
- **Documentação da API:** Swagger UI (`/api-docs`)

## Estrutura do Repositório
```text
techos-samuel-felipe/
├── database/
│   ├── schema.sql        # Estrutura das tabelas do banco techos_db
│   └── seed.sql          # Dados iniciais de demonstração
├── docs/                 # Arquitetura, RNFs, histórias de utilizador e dossiê final
├── public/               # Interface web da aplicação
├── src/
│   ├── config/db.js      # Pool de ligação ao MySQL
│   ├── middlewares/      # Validação de token JWT
│   ├── routes/           # Rotas de autenticação, clientes, equipamentos e OS
│   ├── swagger.js        # Configuração OpenAPI / Swagger
│   └── server.js         # Entrada do servidor Express
├── .env                  # Variáveis de ambiente locais (não versionado)
├── .gitignore            # Ficheiros e pastas ignorados pelo Git
└── package.json