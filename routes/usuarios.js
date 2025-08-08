const express = require('express');
const router = express.Router();
const conn = require('../db/conn');

router.get('/', (req, res) => {
  conn.query('SELECT * FROM usuarios', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

router.post('/', (req, res) => {
  const { nome, email } = req.body;
  if (!nome || !email) {
    return res.status(400).json({ erro: 'Nome e email são obrigatórios' });
  }
  const sql = 'INSERT INTO usuarios (nome, email) VALUES (?, ?)';
  conn.query(sql, [nome, email], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ id: result.insertId });
  });
});

module.exports = router;
