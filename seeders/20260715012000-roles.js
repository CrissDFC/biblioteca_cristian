'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();
    await queryInterface.bulkInsert('Rols', [
      { nombre: 'admin', descripcion: 'Administrador', createdAt: now, updatedAt: now },
      { nombre: 'user', descripcion: 'Usuario', createdAt: now, updatedAt: now }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Rols', { nombre: ['admin', 'user'] });
  }
};
