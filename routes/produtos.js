const express = require('express');
const router = express.Router();
const conn = require('../db/conn');

router.get('/', (req, res) => {
  conn.query('SELECT * FROM produtos', (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

router.post('/', (req, res) => {
  const { nome, preco } = req.body;
  if (!nome || preco == null) {
    return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
  }

  const sql = 'INSERT INTO produtos (nome, preco) VALUES (?, ?)';
  conn.query(sql, [nome, preco], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ id: result.insertId });
  });
});

module.exports = router;
