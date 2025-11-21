const jwt = require('jsonwebtoken');
require('dotenv').config();
const { User } = require('../models');

const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ mensagem: 'Token não fornecido' });

    const parts = authHeader.split(' ');
    if (parts.length !== 2) return res.status(401).json({ mensagem: 'Token inválido' });

    const token = parts[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // { id_usuario, perfil }
    // opcional: carregar usuário do DB
    const user = await User.findByPk(decoded.id_usuario);
    if (!user) return res.status(401).json({ mensagem: 'Usuário não encontrado' });

    req.userModel = user;
    next();
  } catch (err) {
    console.error(err);
    return res.status(401).json({ mensagem: 'Falha na autenticação', erro: err.message });
  }
};

module.exports = authMiddleware;
