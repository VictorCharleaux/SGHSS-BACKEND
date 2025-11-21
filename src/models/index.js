const sequelize = require('../config/sequelize');
const User = require('./user');
const Patient = require('./patient');
const Doctor = require('./doctor');
const Consultation = require('./consultation');

const models = { User, Patient, Doctor, Consultation };

// init models
Object.values(models).forEach(model => model.initModel(sequelize));

// associations
const { User: UserModel, Patient: PatientModel, Doctor: DoctorModel, Consultation: ConsultationModel } = models;

UserModel.hasOne(PatientModel, { foreignKey: 'id_usuario', onDelete: 'CASCADE' });
PatientModel.belongsTo(UserModel, { foreignKey: 'id_usuario' });

UserModel.hasOne(DoctorModel, { foreignKey: 'id_usuario', onDelete: 'CASCADE' });
DoctorModel.belongsTo(UserModel, { foreignKey: 'id_usuario' });

UserModel.hasOne(models.Administrator, { foreignKey: 'id_usuario', onDelete: 'CASCADE' }).catch(()=>{}); // optional

PatientModel.hasMany(ConsultationModel, { foreignKey: 'id_paciente' });
ConsultationModel.belongsTo(PatientModel, { foreignKey: 'id_paciente' });

DoctorModel.hasMany(ConsultationModel, { foreignKey: 'id_medico' });
ConsultationModel.belongsTo(DoctorModel, { foreignKey: 'id_medico' });

module.exports = { sequelize, ...models };
