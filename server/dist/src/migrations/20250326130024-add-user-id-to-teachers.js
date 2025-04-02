"use strict";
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
        var _a;
        yield queryInterface.addColumn("teachers", "user_id", {
            type: Sequelize.INTEGER,
            allowNull: true,
        });
        const [users] = yield queryInterface.sequelize.query("SELECT id FROM users LIMIT 1");
        const defaultUserId = ((_a = users[0]) === null || _a === void 0 ? void 0 : _a.id) || 1;
        yield queryInterface.sequelize.query(`UPDATE teachers SET user_id = ${defaultUserId} WHERE user_id IS NULL`);
        yield queryInterface.changeColumn("teachers", "user_id", {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: "users",
                key: "id",
            },
        });
    }),
    down: (queryInterface) => __awaiter(void 0, void 0, void 0, function* () {
        yield queryInterface.removeColumn("teachers", "user_id");
    }),
};
