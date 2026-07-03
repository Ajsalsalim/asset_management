const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const Employee = require('./Employee');
const Asset = require('./Asset');

const AssetTransaction = sequelize.define('AssetTransaction', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    assetId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'assets',
            key: 'id'
        },
        allowNull: false
    },
    employeeId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'employees',
            key: 'id'
        }
    },
    transactionType: {
        type: DataTypes.ENUM('issue', 'return', 'scrap', 'maintenance'),
        allowNull: false
    },
    issueDate: {
        type: DataTypes.DATE
    },
    returnDate: {
        type: DataTypes.DATE
    },
    reason: {
        type: DataTypes.TEXT
    },
    remarks: {
        type: DataTypes.TEXT
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    tableName: 'asset_transactions',
    timestamps: true
});

AssetTransaction.belongsTo(Asset, { foreignKey: 'assetId' });
AssetTransaction.belongsTo(Employee, { foreignKey: 'employeeId' });
Asset.hasMany(AssetTransaction, { foreignKey: 'assetId' });
Employee.hasMany(AssetTransaction, { foreignKey: 'employeeId' });

module.exports = AssetTransaction;
