const { Doctor, User } = require('../models');

async function createDoctor(req, res) {
  try {
    const { id_usuario, crm, especialidade, telefone } = req.body;
    if (!id_usuario || !crm) return res.status(400).json({ mensagem: 'id_usuario e crm são obrigatórios' });

    const user = await User.findByPk(id_usuario);
    if (!user) return res.status(404).json({ mensagem: 'Usuário não encontrado' });

    const exists = await Doctor.findOne({ where: { crm } });
    if (exists) return res.status(400).json({ mensagem: 'CRM já cadastrado' });

    const doctor = await Doctor.create({ id_usuario, crm, especialidade, telefone });
    return res.status(201).json(doctor);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

async function listDoctors(req, res) {
  try {
    const doctors = await Doctor.findAll({ include: [{ model: User, attributes: ['nome','email'] }] });
    return res.json(doctors);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

module.exports = { createDoctor, listDoctors };
