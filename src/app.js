const express = require('express');
const cors = require('cors');
const routes = require('./routes');
const { sequelize } = require('./models');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api', routes);

// health check
app.get('/', (req, res) => res.json({ status: 'ok', app: 'SGHSS Backend' }));

// connect and sync DB
async function initDatabase() {
  try {
    await sequelize.authenticate();
    console.log('Conexão com o banco de dados estabelecida.');
    // sincroniza as models (para desenvolvimento). Em produção use migrations.
    await sequelize.sync({ alter: true });
    console.log('Models sincronizadas.');
  } catch (error) {
    console.error('Erro ao conectar no banco:', error);
    process.exit(1);
  }
}
initDatabase();

module.exports = app;
