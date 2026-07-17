const permisoService = require("../services/permiso.service");

const idFrom = (req) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    const error = new Error("Id de permiso inválido");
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
    res.status(200).json(await permisoService.getAll());
  } catch (error) {
    next(error);
  }
};

const getById = async (req, res, next) => {
  try {
    const permiso = await permisoService.getById(idFrom(req));
    if (!permiso) {
      const error = new Error("Permiso no encontrado");
      error.status = 404;
      throw error;
    }
    res.status(200).json(permiso);
  } catch (error) {
    next(error);
  }
};

const create = async (req, res, next) => {
  try {
    validate(req.body);
    res.status(201).json(await permisoService.create(req.body));
  } catch (error) {
    next(error);
  }
};

const update = async (req, res, next) => {
  try {
    validate(req.body);
    const permiso = await permisoService.update(idFrom(req), req.body);
    if (!permiso) {
      const error = new Error("Permiso no encontrado");
      error.status = 404;
      throw error;
    }
    res.status(200).json(permiso);
  } catch (error) {
    next(error);
  }
};

const remove = async (req, res, next) => {
  try {
    const permiso = await permisoService.delete(idFrom(req));
    if (!permiso) {
      const error = new Error("Permiso no encontrado");
      error.status = 404;
      throw error;
    }
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = { getAll, getById, create, update, delete: remove };
