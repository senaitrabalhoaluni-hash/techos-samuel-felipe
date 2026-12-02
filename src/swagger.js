module.exports = {
  openapi: '3.0.0',
  info: {
    title: 'TechOS API',
    version: '2.0.0',
    description: 'API RESTful para gestão de clientes, equipamentos e ordens de serviço'
  },
  servers: [{ url: 'http://localhost:3000' }],
  components: {
    securitySchemes: {
      bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
    }
  },
  paths: {
    '/health': { get: { summary: 'Status da API', responses: { 200: { description: 'OK' } } } },
    '/api/auth/register': { post: { summary: 'Cadastrar usuário', responses: { 201: { description: 'Criado' } } } },
    '/api/auth/login': { post: { summary: 'Autenticar usuário (JWT)', responses: { 200: { description: 'Token gerado' } } } },
    '/api/clientes': {
      get: { summary: 'Listar clientes', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Lista' } } },
      post: { summary: 'Criar cliente', security: [{ bearerAuth: [] }], responses: { 201: { description: 'Criado' } } }
    },
    '/api/equipamentos': {
      get: { summary: 'Listar equipamentos', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Lista' } } },
      post: { summary: 'Criar equipamento', security: [{ bearerAuth: [] }], responses: { 201: { description: 'Criado' } } }
    },
    '/api/os': {
      get: { summary: 'Listar e filtrar Ordens de Serviço', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Lista' } } },
      post: { summary: 'Abrir Ordem de Serviço', security: [{ bearerAuth: [] }], responses: { 201: { description: 'Criada' } } }
    },
    '/api/os/{id}/status': {
      patch: { summary: 'Atualizar status da OS', security: [{ bearerAuth: [] }], responses: { 200: { description: 'Atualizado' } } }
    }
  }
};