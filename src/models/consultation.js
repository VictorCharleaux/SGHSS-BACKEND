const { DataTypes, Model } = require('sequelize');

class Consultation extends Model {
  static initModel(sequelize) {
    Consultation.init({
      id_consulta: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
      },
      data_consulta: { type: DataTypes.DATEONLY, allowNull: false },
      hora_consulta: { type: DataTypes.TIME, allowNull: false },
      id_paciente: { type: DataTypes.INTEGER, allowNull: false },
      id_medico: { type: DataTypes.INTEGER, allowNull: false },
      observacoes: { type: DataTypes.TEXT, allowNull: true }
    }, {
      sequelize,
      modelName: 'Consultation',
      tableName: 'consultas',
      timestamps: true
    });
  }
}

module.exports = Consultation;
