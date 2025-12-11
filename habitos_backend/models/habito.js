const { DataTypes } = require('sequelize');
const sequelize = require('../database/connection');
const Usuario = require('./usuario');

const Habito = sequelize.define('habito', {
  id_habito: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  id_usuario: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: Usuario,
      key: 'id_usuario'
    }
  },
  titulo: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  descricao: {
    type: DataTypes.STRING(255)
  },
  frequencia: {
    type: DataTypes.TEXT
  },
  data_criacao: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'habito',
  timestamps: false
});

// RELACIONAMENTO
Habito.belongsTo(Usuario, { foreignKey: 'id_usuario' });
Usuario.hasMany(Habito, { foreignKey: 'id_usuario' });

module.exports = Habito;

