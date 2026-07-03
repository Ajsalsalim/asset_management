const express = require('express');
const router = express.Router();
const { AssetCategory } = require('../models');

router.get('/', async (req, res) => {
    try {
        const categories = await AssetCategory.findAll();
        res.render('categories/list', { categories });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching categories', error });
    }
});

router.get('/add', (req, res) => {
    res.render('categories/form', { category: null });
});

router.post('/', async (req, res) => {
    try {
        const { name, description } = req.body;
        await AssetCategory.create({ name, description });
        res.redirect('/categories');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error creating category', error });
    }
});

router.get('/edit/:id', async (req, res) => {
    try {
        const category = await AssetCategory.findByPk(req.params.id);
        if (!category) {
            return res.status(404).render('error', { message: 'Category not found' });
        }
        res.render('categories/form', { category });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching category', error });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const { name, description } = req.body;
        const category = await AssetCategory.findByPk(req.params.id);
        if (!category) {
            return res.status(404).render('error', { message: 'Category not found' });
        }
        await category.update({ name, description });
        res.redirect('/categories');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error updating category', error });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const category = await AssetCategory.findByPk(req.params.id);
        if (!category) {
            return res.status(404).json({ error: 'Category not found' });
        }
        await category.destroy();
        res.redirect('/categories');
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error deleting category' });
    }
});

module.exports = router;
