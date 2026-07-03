const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');
const AssetCategory = require('./AssetCategory');

const Asset = sequelize.define('Asset', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    serialNumber: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
    model: {
        type: DataTypes.STRING
    },
    make: {
        type: DataTypes.STRING
    },
    categoryId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'asset_categories',
            key: 'id'
        }
    },
    purchaseDate: {
        type: DataTypes.DATE
    },
    purchasePrice: {
        type: DataTypes.DECIMAL(10, 2)
    },
    status: {
        type: DataTypes.ENUM('in_stock', 'issued', 'scrapped', 'maintenance'),
        defaultValue: 'in_stock'
    },
    location: {
        type: DataTypes.STRING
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
    tableName: 'assets',
    timestamps: true
});

Asset.belongsTo(AssetCategory, { foreignKey: 'categoryId' });
AssetCategory.hasMany(Asset, { foreignKey: 'categoryId' });

module.exports = Asset;
