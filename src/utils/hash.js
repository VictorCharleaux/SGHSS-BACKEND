const bcrypt = require('bcrypt');
require('dotenv').config();

const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);

async function hashSenha(senha) {
  return bcrypt.hash(senha, saltRounds);
}

module.exports = { hashSenha };
