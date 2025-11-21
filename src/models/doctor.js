const { DataTypes, Model } = require('sequelize');

class Doctor extends Model {
  static initModel(sequelize) {
    Doctor.init({
      id_medico: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      id_usuario: { type: DataTypes.INTEGER, allowNull: false },
      crm: { type: DataTypes.STRING, allowNull: false, unique: true },
      especialidade: { type: DataTypes.STRING, allowNull: true },
      telefone: { type: DataTypes.STRING, allowNull: true }
    }, {
      sequelize,
      modelName: 'Doctor',
      tableName: 'medicos',
      timestamps: true
    });
  }
}

module.exports = Doctor;
