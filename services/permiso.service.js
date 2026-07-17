const Permiso = require("../models/Permiso");

const getAll = () => Permiso.findAll();

const getById = (id) => Permiso.findByPk(id);

const create = ({ nombre, descripcion }) => Permiso.create({ nombre, descripcion });

const update = async (id, { nombre, descripcion }) => {
  const permiso = await Permiso.findByPk(id);
  if (!permiso) return null;
  return permiso.update({ nombre, descripcion });
};

const remove = async (id) => {
  const permiso = await Permiso.findByPk(id);
  if (!permiso) return null;
  await permiso.destroy();
  return permiso;
};

module.exports = { getAll, getById, create, update, delete: remove };
