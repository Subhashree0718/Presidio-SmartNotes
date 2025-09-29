const express = require('express');
const router = express.Router();
const pool = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();
router.post('/signup', async (req, res) => {
    const { name, email, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    try {
        const newUser = await pool.query(
            'INSERT INTO users (name, email, password) VALUES ($1,$2,$3) RETURNING *',
            [name, email, hashedPassword]
        );
        res.json({ user: newUser.rows[0] });
    } catch(err) {
        res.status(400).send(err.detail);
    }
});

router.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await pool.query('SELECT * FROM users WHERE email=$1', [email]);
        if(user.rows.length === 0) return res.status(400).send('Email not found');

        const validPass = await bcrypt.compare(password, user.rows[0].password);
        if(!validPass) return res.status(400).send('Invalid Password');

        const token = jwt.sign({ id: user.rows[0].id, role: user.rows[0].role }, process.env.JWT_SECRET, { expiresIn: '1h' });
        res.json({ token });
    } catch(err) {
        res.status(500).send(err.message);
    }
});

module.exports = router;
