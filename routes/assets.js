const express = require('express');
const router = express.Router();
const { Asset, AssetCategory, AssetTransaction, Employee } = require('../models');
const { Op } = require('sequelize');

router.get('/', async (req, res) => {
    try {
        const { search, category, status } = req.query;
        const where = {};

        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { serialNumber: { [Op.iLike]: `%${search}%` } },
                { model: { [Op.iLike]: `%${search}%` } }
            ];
        }

        if (category) {
            where.categoryId = category;
        }

        if (status) {
            where.status = status;
        }

        const assets = await Asset.findAll({
            where,
            include: [{ model: AssetCategory }]
        });

        const categories = await AssetCategory.findAll();
        res.render('assets/list', { assets, categories });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching assets', error });
    }
});

router.get('/add', async (req, res) => {
    try {
        const categories = await AssetCategory.findAll();
        res.render('assets/form', { asset: null, categories });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error loading form', error });
    }
});

router.post('/', async (req, res) => {
    try {
        const { name, serialNumber, model, make, categoryId, purchaseDate, purchasePrice, location, remarks } = req.body;
        await Asset.create({
            name,
            serialNumber,
            model,
            make,
            categoryId,
            purchaseDate,
            purchasePrice,
            location,
            remarks,
            status: 'in_stock'
        });
        res.redirect('/assets');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error creating asset', error });
    }
});

router.get('/edit/:id', async (req, res) => {
    try {
        const asset = await Asset.findByPk(req.params.id, {
            include: [{ model: AssetCategory }]
        });
        const categories = await AssetCategory.findAll();
        if (!asset) {
            return res.status(404).render('error', { message: 'Asset not found' });
        }
        res.render('assets/form', { asset, categories });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching asset', error });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { name, serialNumber, model, make, categoryId, purchaseDate, purchasePrice, status, location, remarks } = req.body;
        const asset = await Asset.findByPk(req.params.id);
        if (!asset) {
            return res.status(404).render('error', { message: 'Asset not found' });
        }
        await asset.update({
            name,
            serialNumber,
            model,
            make,
            categoryId,
            purchaseDate,
            purchasePrice,
            status,
            location,
            remarks
        });
        res.redirect('/assets');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error updating asset', error });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const asset = await Asset.findByPk(req.params.id);
        if (!asset) {
            return res.status(404).json({ error: 'Asset not found' });
        }
        await asset.destroy();
        res.redirect('/assets');
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error deleting asset' });
    }
});

module.exports = router;
