const authService = require('../service/authService');

exports.login = (req, res) => {
  const { username, password } = req.body;
  const result = authService.login(username, password);
  if (result.success) {
    return res.status(200).json(result);
  }
  return res.status(400).json(result);
};
