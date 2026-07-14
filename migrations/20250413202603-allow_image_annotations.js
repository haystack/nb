'use strict';

module.exports = {
    up: async (queryInterface, Sequelize) => {
        const table = await queryInterface.describeTable('html_locations')
        if (!table.width) {
            await queryInterface.addColumn('html_locations', 'width', { type: Sequelize.DOUBLE, allowNull: true })
        }
        if (!table.height) {
            await queryInterface.addColumn('html_locations', 'height', { type: Sequelize.DOUBLE, allowNull: true })
        }
        await queryInterface.changeColumn('html_locations', 'start_offset', { type: Sequelize.DOUBLE, allowNull: false })
        await queryInterface.changeColumn('html_locations', 'end_offset', { type: Sequelize.DOUBLE, allowNull: false })
    },

    down: async (queryInterface, Sequelize) => {
        const table = await queryInterface.describeTable('html_locations')
        if (table.width) {
            await queryInterface.removeColumn('html_locations', 'width')
        }
        if (table.height) {
            await queryInterface.removeColumn('html_locations', 'height')
        }
        await queryInterface.changeColumn('html_locations', 'start_offset', { type: Sequelize.INTEGER, allowNull: false })
        await queryInterface.changeColumn('html_locations', 'end_offset', { type: Sequelize.INTEGER, allowNull: false })
    }
};
