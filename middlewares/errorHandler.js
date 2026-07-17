const errorHandler = (error, req, res, next) => {
  let status = error.status || 500;

  if (error.name === "SequelizeUniqueConstraintError") status = 409;
  if (error.name === "SequelizeValidationError") status = 400;

  const message = status === 500 ? "Error interno del servidor" : error.message;
  res.status(status).json({ message });
};

module.exports = errorHandler;
