const express = require('express');
const router = express.Router();
const { Employee } = require('../models');
const { Op } = require('sequelize');

// Get all employees with filters
router.get('/', async (req, res) => {
    try {
        const { search, status } = req.query;
        const where = {};

        if (search) {
            where[Op.or] = [
                { name: { [Op.iLike]: `%${search}%` } },
                { email: { [Op.iLike]: `%${search}%` } }
            ];
        }

        if (status) {
            where.status = status;
        }

        const employees = await Employee.findAll({ where });
        res.render('employees/list', { employees });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching employees', error });
    }
});

// Show add employee form
router.get('/add', (req, res) => {
    res.render('employees/form', { employee: null });
});

// Create employee
router.post('/', async (req, res) => {
    try {
        const { name, email, phone, department, designation } = req.body;
        await Employee.create({
            name,
            email,
            phone,
            department,
            designation,
            status: 'active'
        });
        res.redirect('/employees');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error creating employee', error });
    }
});

// Show edit employee form
router.get('/edit/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);
        if (!employee) {
            return res.status(404).render('error', { message: 'Employee not found' });
        }
        res.render('employees/form', { employee });
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error fetching employee', error });
    }
});

// Update employee
router.put('/:id', async (req, res) => {
    try {
        const { name, email, phone, department, designation, status } = req.body;
        const employee = await Employee.findByPk(req.params.id);
        if (!employee) {
            return res.status(404).render('error', { message: 'Employee not found' });
        }
        await employee.update({
            name,
            email,
            phone,
            department,
            designation,
            status
        });
        res.redirect('/employees');
    } catch (error) {
        console.error(error);
        res.status(500).render('error', { message: 'Error updating employee', error });
    }
});

// Delete employee
router.delete('/:id', async (req, res) => {
    try {
        const employee = await Employee.findByPk(req.params.id);
        if (!employee) {
            return res.status(404).json({ error: 'Employee not found' });
        }
        await employee.destroy();
        res.redirect('/employees');
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Error deleting employee' });
    }
});

module.exports = router;
