const { User } = require('../models');

async function createUser(req, res) {
  try {
    const { nome, email, senha, perfil } = req.body;
    if (!nome || !email || !senha) return res.status(400).json({ mensagem: 'nome, email e senha são obrigatórios' });

    const exists = await User.findOne({ where: { email } });
    if (exists) return res.status(400).json({ mensagem: 'Email já cadastrado' });

    const user = await User.create({ nome, email, senha, perfil: perfil || 'paciente' });
    return res.status(201).json({ id_usuario: user.id_usuario, nome: user.nome, email: user.email, perfil: user.perfil });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

async function listUsers(req, res) {
  try {
    const users = await User.findAll({ attributes: ['id_usuario','nome','email','perfil'] });
    return res.json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

module.exports = { createUser, listUsers };
