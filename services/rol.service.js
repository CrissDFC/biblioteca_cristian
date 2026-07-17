const Rol = require("../models/Rol");

const getAll = () => Rol.findAll();

const getById = (id) => Rol.findByPk(id);

const create = ({ nombre, descripcion }) => Rol.create({ nombre, descripcion });

const update = async (id, { nombre, descripcion }) => {
  const rol = await Rol.findByPk(id);
  if (!rol) return null;
  return rol.update({ nombre, descripcion });
};

const remove = async (id) => {
  const rol = await Rol.findByPk(id);
  if (!rol) return null;
  await rol.destroy();
  return rol;
};

module.exports = { getAll, getById, create, update, delete: remove };
