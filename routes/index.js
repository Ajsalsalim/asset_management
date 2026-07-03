const express = require('express');
const router = express.Router();
const { Employee, Asset, AssetCategory, AssetTransaction } = require('../models');
const { Op } = require('sequelize');

// Dashboard/Home
router.get('/', async (req, res) => {
    try {
        const totalEmployees = await Employee.count();
        const totalAssets = await Asset.count();
        const assetsInStock = await Asset.count({ where: { status: 'in_stock' } });
        const assetsIssued = await Asset.count({ where: { status: 'issued' } });
        const totalCategories = await AssetCategory.count();

        res.render('index', {
            totalEmployees,
            totalAssets,
            assetsInStock,
            assetsIssued,
            totalCategories
        });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error loading dashboard', error });
    }
});

module.exports = router;
