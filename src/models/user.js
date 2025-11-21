const { DataTypes, Model } = require('sequelize');
const bcrypt = require('bcrypt');
const sequelize = require('../config/sequelize');
require('dotenv').config();

class User extends Model {
  static initModel(sequelizeInstance) {
    User.init({
      id_usuario: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      nome: { type: DataTypes.STRING, allowNull: false },
      email: { type: DataTypes.STRING, allowNull: false, unique: true },
      senha: { type: DataTypes.STRING, allowNull: false },
      perfil: { type: DataTypes.ENUM('paciente','medico','administrador'), allowNull: false, defaultValue: 'paciente' }
    }, {
      sequelize: sequelizeInstance,
      modelName: 'User',
      tableName: 'usuarios',
      timestamps: true,
      hooks: {
        beforeCreate: async (user) => {
          const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
          user.senha = await bcrypt.hash(user.senha, saltRounds);
        },
        beforeUpdate: async (user) => {
          if (user.changed('senha')) {
            const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);
            user.senha = await bcrypt.hash(user.senha, saltRounds);
          }
        }
      }
    });
  }

  // instance method to compare password
  async checkSenha(plain) {
    return bcrypt.compare(plain, this.senha);
  }
}

module.exports = User;
