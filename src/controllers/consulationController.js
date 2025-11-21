const { Consultation, Patient, Doctor } = require('../models');

async function createConsultation(req, res) {
  try {
    const { id_paciente, id_medico, data_consulta, hora_consulta, observacoes } = req.body;
    if (!id_paciente || !id_medico || !data_consulta || !hora_consulta) return res.status(400).json({ mensagem: 'Campos obrigatórios faltando' });

    const patient = await Patient.findByPk(id_paciente);
    const doctor = await Doctor.findByPk(id_medico);
    if (!patient || !doctor) return res.status(404).json({ mensagem: 'Paciente ou médico não encontrado' });

    const consulta = await Consultation.create({ id_paciente, id_medico, data_consulta, hora_consulta, observacoes });
    return res.status(201).json(consulta);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

async function listConsultations(req, res) {
  try {
    const consultas = await Consultation.findAll({ include: [ Patient, Doctor ] });
    return res.json(consultas);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

async function getConsultationById(req, res) {
  try {
    const { id } = req.params;
    const consulta = await Consultation.findByPk(id, { include: [ Patient, Doctor ] });
    if (!consulta) return res.status(404).json({ mensagem: 'Consulta não encontrada' });
    return res.json(consulta);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

module.exports = { createConsultation, listConsultations, getConsultationById };
