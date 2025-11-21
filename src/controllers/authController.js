const jwt = require('jsonwebtoken');
require('dotenv').config();
const { User } = require('../models');

async function login(req, res) {
  try {
    const { email, senha } = req.body;
    if (!email || !senha) return res.status(400).json({ mensagem: 'Email e senha são obrigatórios' });

    const user = await User.findOne({ where: { email } });
    if (!user) return res.status(404).json({ mensagem: 'Usuário não encontrado' });

    const valid = await user.checkSenha(senha);
    if (!valid) return res.status(401).json({ mensagem: 'Senha inválida' });

    const payload = { id_usuario: user.id_usuario, perfil: user.perfil };
    const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });

    return res.json({ mensagem: 'Login realizado com sucesso', token });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ mensagem: 'Erro interno', erro: err.message });
  }
}

module.exports = { login };
