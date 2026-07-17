const authService = require("../services/auth.service");

const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      const error = new Error("username, email y password son requeridos");
      error.status = 400;
      throw error;
    }

    const user = await authService.register({ username, email, password });
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      const error = new Error("email y password son requeridos");
      error.status = 400;
      throw error;
    }
    const token = await authService.login(req.body);
    res.status(200).json({
      message: "Inicio de sesión exitoso",
      token,
    });
  } catch (error) {
    next(error);
  }
};
module.exports = {
  register,
  login,
};
