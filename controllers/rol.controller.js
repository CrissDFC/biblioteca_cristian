const rolService = require("../services/rol.service");

const idFrom = (req) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    const error = new Error("Id de rol inválido");
    error.status = 400;
    throw error;
  }
  return id;
};

const validate = ({ nombre }) => {
  if (typeof nombre !== "string" || !nombre.trim()) {
    const error = new Error("El nombre es requerido");
    error.status = 400;
    throw error;
  }
};

const getAll = async (req, res, next) => {
  try {
    res.status(200).json(await rolService.getAll());
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const rol = await rolService.getById(idFrom(req));
    if (!rol) {
      const error = new Error("Rol no encontrado");
      error.status = 404;
      throw error;
    }
    res.status(200).json(rol);
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    validate(req.body);
    res.status(201).json(await rolService.create(req.body));
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    validate(req.body);
    const rol = await rolService.update(idFrom(req), req.body);
    if (!rol) {
      const error = new Error("Rol no encontrado");
      error.status = 404;
      throw error;
    }
    res.status(200).json(rol);
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const rol = await rolService.delete(idFrom(req));
    if (!rol) {
      const error = new Error("Rol no encontrado");
      error.status = 404;
      throw error;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
