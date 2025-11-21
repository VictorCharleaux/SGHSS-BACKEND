const { Patient, User } = require('../models');

async function createPatient(req, res) {
  try {
    const { id_usuario, cpf, telefone, data_nascimento } = req.body;
    if (!id_usuario || !cpf) return res.status(400).json({ mensagem: 'id_usuario e cpf são obrigatórios' });

    // verifica se usuário existe
    const user = await User.findByPk(id_usuario);
    if (!user) return res.status(404).json({ mensagem: 'Usuário não encontrado' });

    const exists = await Patient.findOne({ where: { cpf } });
    if (exists) return res.status(400).json({ mensagem: 'CPF já cadastrado' });

    const patient = await Patient.create({ id_usuario, cpf, telefone, data_nascimento });
    return res.status(201).json(patient);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

async function listPatients(req, res) {
  try {
    const patients = await Patient.findAll({ include: [{ model: User, attributes: ['nome','email'] }] });
    return res.json(patients);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

async function getPatientById(req, res) {
  try {
    const id = req.params.id;
    const patient = await Patient.findByPk(id, { include: [{ model: User, attributes: ['nome','email'] }] });
    if (!patient) return res.status(404).json({ mensagem: 'Paciente não encontrado' });
    return res.json(patient);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

module.exports = { createPatient, listPatients, getPatientById };
