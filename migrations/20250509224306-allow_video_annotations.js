'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        const table = await queryInterface.describeTable('html_locations')
        if (!table.start_time) {
            await queryInterface.addColumn('html_locations', 'start_time', { type: Sequelize.DOUBLE, allowNull: true })
        }
        if (!table.end_time) {
            await queryInterface.addColumn('html_locations', 'end_time', { type: Sequelize.DOUBLE, allowNull: true })
        }
    },

    down: async (queryInterface, Sequelize) => {
        const table = await queryInterface.describeTable('html_locations')
        if (table.start_time) {
            await queryInterface.removeColumn('html_locations', 'start_time')
        }
        if (table.end_time) {
            await queryInterface.removeColumn('html_locations', 'end_time')
        }
    }
};
