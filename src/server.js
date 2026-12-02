require('dotenv').config();
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger');

const authRoutes = require('./routes/authRoutes');
const clientesRoutes = require('./routes/clientesRoutes');
const equipamentosRoutes = require('./routes/equipamentosRoutes');
const osRoutes = require('./routes/osRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api/auth', authRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/equipamentos', equipamentosRoutes);
app.use('/api/os', osRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'TechOS API', bloco: 2 });
});

app.listen(PORT, () => {
  console.log(`TechOS rodando em http://localhost:${PORT}`);
  console.log(`Swagger em http://localhost:${PORT}/api-docs`);
});