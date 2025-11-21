const { DataTypes, Model } = require('sequelize');

class Patient extends Model {
  static initModel(sequelize) {
    Patient.init({
      id_paciente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      id_usuario: {
        type: DataTypes.INTEGER,
        allowNull: false
      },
      cpf: { type: DataTypes.STRING(11), allowNull: false, unique: true },
      telefone: { type: DataTypes.STRING, allowNull: true },
      data_nascimento: { type: DataTypes.DATEONLY, allowNull: true }
    }, {
      sequelize,
      modelName: 'Patient',
      tableName: 'pacientes',
      timestamps: true
    });
  }
}

module.exports = Patient;
