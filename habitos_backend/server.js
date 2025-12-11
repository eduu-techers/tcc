require('dotenv').config();
const express = require('express');
const app = express();

const sequelize = require('./database/connection');

// IMPORTAR AS ROTAS PRIMEIRO!
const usuarioRoutes = require('./routes/usuario.routes');
const habitoRoutes = require('./routes/habito.routes');

// Middleware para JSON
app.use(express.json());

// REGISTRO DAS ROTAS (depois dos imports)
app.use('/usuarios', usuarioRoutes);
app.use('/habitos', habitoRoutes);

// Inicialização do servidor
async function init() {
  try {
    // Testando conexão
    await sequelize.authenticate();
    console.log("Conexão com SQLite OK. Arquivo:", process.env.DB_STORAGE);

    // Sincronizando tabelas
    await sequelize.sync({ alter: true });
    console.log('✔ Tabelas sincronizadas.');

    // Iniciar servidor
    app.listen(3000, () => {
      console.log(' Servidor rodando na porta 3000');
    });

  } catch (error) {
    console.error("Erro ao iniciar servidor:", error);
  }
}

init();