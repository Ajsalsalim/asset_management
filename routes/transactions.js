const express = require('express');
const router = express.Router();
const { AssetTransaction, Asset, Employee } = require('../models');

// Get stock view
router.get('/stock', async (req, res) => {
    try {
        const assets = await Asset.findAll({
            where: { status: 'in_stock' },
            include: [{ model: require('../models').AssetCategory }]
        });

        let totalValue = 0;
        assets.forEach(asset => {
            if (asset.purchasePrice) {
                totalValue += parseFloat(asset.purchasePrice);
            }
        });

        res.render('transactions/stock', { assets, totalValue });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching stock', error });
    }
});

// Get issue asset form
router.get('/issue', async (req, res) => {
    try {
        const assets = await Asset.findAll({ where: { status: 'in_stock' } });
        const employees = await Employee.findAll({ where: { status: 'active' } });
        res.render('transactions/issue', { assets, employees });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error loading form', error });
    }
});

// Issue asset
router.post('/issue', async (req, res) => {
    try {
        const { assetId, employeeId, issueDate, remarks } = req.body;
        const asset = await Asset.findByPk(assetId);

        if (!asset) {
            return res.status(404).render('error', { message: 'Asset not found' });
        }

        await AssetTransaction.create({
            assetId,
            employeeId,
            transactionType: 'issue',
            issueDate,
            remarks
        });

        await asset.update({ status: 'issued' });
        res.redirect('/transactions/history');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error issuing asset', error });
    }
});

// Get return asset form
router.get('/return', async (req, res) => {
    try {
        const assets = await Asset.findAll({ where: { status: 'issued' } });
        res.render('transactions/return', { assets });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error loading form', error });
    }
});

// Return asset
router.post('/return', async (req, res) => {
    try {
        const { assetId, returnDate, reason, remarks } = req.body;
        const asset = await Asset.findByPk(assetId);

        if (!asset) {
            return res.status(404).render('error', { message: 'Asset not found' });
        }

        const transaction = await AssetTransaction.findOne({
            where: { assetId, transactionType: 'issue', returnDate: null }
        });

        if (transaction) {
            await transaction.update({ returnDate, reason, remarks });
        }

        await asset.update({ status: 'in_stock' });
        res.redirect('/transactions/history');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error returning asset', error });
    }
});

// Get scrap asset form
router.get('/scrap', async (req, res) => {
    try {
        const assets = await Asset.findAll({ where: { status: ['in_stock', 'issued'] } });
        res.render('transactions/scrap', { assets });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error loading form', error });
    }
});

// Scrap asset
router.post('/scrap', async (req, res) => {
    try {
        const { assetId, reason, remarks } = req.body;
        const asset = await Asset.findByPk(assetId);

        if (!asset) {
            return res.status(404).render('error', { message: 'Asset not found' });
        }

        await AssetTransaction.create({
            assetId,
            transactionType: 'scrap',
            reason,
            remarks
        });

        await asset.update({ status: 'scrapped' });
        res.redirect('/transactions/history');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error scrapping asset', error });
    }
});

// Get asset history
router.get('/history', async (req, res) => {
    try {
        const transactions = await AssetTransaction.findAll({
            include: [
                { model: Asset },
                { model: Employee }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.render('transactions/history', { transactions });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching history', error });
    }
});

// Get single asset history
router.get('/asset/:id', async (req, res) => {
    try {
        const asset = await Asset.findByPk(req.params.id);
        if (!asset) {
            return res.status(404).render('error', { message: 'Asset not found' });
        }

        const transactions = await AssetTransaction.findAll({
            where: { assetId: req.params.id },
            include: [
                { model: Employee }
            ],
            order: [['createdAt', 'DESC']]
        });

        res.render('transactions/asset-history', { asset, transactions });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching asset history', error });
    }
});

module.exports = router;
