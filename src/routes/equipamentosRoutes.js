const express = require('express');
const db = require('../config/db');
const autenticarToken = require('../middlewares/auth');

const router = express.Router();

router.get('/', autenticarToken, async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT e.*, c.nome AS cliente_nome
      FROM equipamentos e
      INNER JOIN clientes c ON e.cliente_id = c.id
      ORDER BY e.id DESC
    `);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.post('/', autenticarToken, async (req, res) => {
  try {
    const { cliente_id, tipo, marca_modelo, numero_serie } = req.body;
    if (!cliente_id || !tipo || !marca_modelo) {
      return res.status(400).json({ erro: 'Cliente, tipo e marca/modelo são obrigatórios.' });
    }

    const [result] = await db.query(
      'INSERT INTO equipamentos (cliente_id, tipo, marca_modelo, numero_serie) VALUES (?, ?, ?, ?)',
      [cliente_id, tipo, marca_modelo, numero_serie || null]
    );
    res.status(201).json({ id: result.insertId, cliente_id, tipo, marca_modelo, numero_serie });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

router.delete('/:id', autenticarToken, async (req, res) => {
  try {
    await db.query('DELETE FROM equipamentos WHERE id = ?', [req.params.id]);
    res.json({ mensagem: 'Equipamento removido com sucesso.' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;