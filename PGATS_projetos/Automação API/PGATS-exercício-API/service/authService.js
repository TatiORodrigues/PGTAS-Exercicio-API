const userModel = require('../model/userModel');

module.exports = {
  login: (username, password) => {
    if (!username || !password) {
      return { success: false, message: 'Usuário e senha obrigatórios.' };
    }
    const user = userModel.findByUsername(username);
    if (!user) {
      return { success: false, message: 'Usuário não encontrado.' };
    }
    if (user.password !== password) {
      return { success: false, message: 'Senha incorreta.' };
    }
    return { success: true, user: { id: user.id, username: user.username } };
  }
};
