'use strict';
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
module.exports = {
    up: (queryInterface, Sequelize) => __awaiter(void 0, void 0, void 0, function* () {
        yield queryInterface.renameColumn('disciplines', 'title', 'name');
        yield queryInterface.renameColumn('disciplines', 'image', 'main_image');
        yield queryInterface.changeColumn('disciplines', 'duration', {
            type: Sequelize.STRING,
            allowNull: false,
        });
        yield queryInterface.addColumn('disciplines', 'benefits', {
            type: Sequelize.JSON,
            allowNull: false,
            defaultValue: [],
        });
        yield queryInterface.addColumn('disciplines', 'images', {
            type: Sequelize.JSON,
            allowNull: false,
            defaultValue: [],
        });
    }),
    down: (queryInterface, Sequelize) => __awaiter(void 0, void 0, void 0, function* () {
        yield queryInterface.renameColumn('disciplines', 'name', 'title');
        yield queryInterface.renameColumn('disciplines', 'main_image', 'image');
        yield queryInterface.changeColumn('disciplines', 'duration', {
            type: Sequelize.INTEGER,
            allowNull: false,
        });
        yield queryInterface.removeColumn('disciplines', 'benefits');
        yield queryInterface.removeColumn('disciplines', 'images');
    }),
};
