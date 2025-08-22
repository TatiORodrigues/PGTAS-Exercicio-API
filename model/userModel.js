// Usuários em memória
const users = [
  { id: 1, username: 'admin', password: 'admin123' },
  { id: 2, username: 'user', password: 'user123' }
];

module.exports = {
  findByUsername: (username) => users.find(u => u.username === username),
  getAll: () => users,
};
