const express = require('express');
const router = express.Router();
const pool = require('../db');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
    const { title, content, tags } = req.body;
    try {
        const newNote = await pool.query(
            'INSERT INTO notes (title, content, tags, owner_id) VALUES ($1,$2,$3,$4) RETURNING *',
            [title, content, tags, req.user.id]
        );
        res.json(newNote.rows[0]);
    } catch(err) {
        res.status(500).send(err.message);
    }
});

router.get('/', auth, async (req, res) => {
    const { tag, page = 1, limit = 10 } = req.query;
    const offset = (page-1)*limit;
    try {
        let query = 'SELECT * FROM notes WHERE owner_id=$1';
        let params = [req.user.id];

        if(tag){
            query += ' AND $2 = ANY(tags)';
            params.push(tag);
        }

        query += ' ORDER BY created_at DESC LIMIT $3 OFFSET $4';
        params.push(limit, offset);

        const notes = await pool.query(query, params);
        res.json(notes.rows);
    } catch(err) {
        res.status(500).send(err.message);
    }
});

router.put('/:id', auth, async (req,res) => {
    const { id } = req.params;
    const { title, content, tags } = req.body;

    try {
        const note = await pool.query('SELECT * FROM notes WHERE id=$1', [id]);
        if(note.rows[0].owner_id !== req.user.id && req.user.role !== 'admin')
            return res.status(403).send('Forbidden');

        const updatedNote = await pool.query(
            'UPDATE notes SET title=$1, content=$2, tags=$3, updated_at=NOW() WHERE id=$4 RETURNING *',
            [title, content, tags, id]
        );
        res.json(updatedNote.rows[0]);
    } catch(err) {
        res.status(500).send(err.message);
    }
});

router.delete('/:id', auth, async (req,res) => {
    const { id } = req.params;
    try {
        const note = await pool.query('SELECT * FROM notes WHERE id=$1', [id]);
        if(note.rows[0].owner_id !== req.user.id && req.user.role !== 'admin')
            return res.status(403).send('Forbidden');

        await pool.query('DELETE FROM notes WHERE id=$1', [id]);
        res.send('Note Deleted');
    } catch(err){
        res.status(500).send(err.message);
    }
});

module.exports = router;
