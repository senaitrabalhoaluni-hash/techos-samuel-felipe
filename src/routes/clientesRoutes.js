const express = require('express');
const db = require('../config/db');
const autenticarToken = require('../middlewares/auth');

const router = express.Router();

// Listar clientes
router.get('/', autenticarToken, async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM clientes ORDER BY id DESC');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Cadastrar cliente
router.post('/', autenticarToken, async (req, res) => {
  try {
    const { nome, documento, cpf_cnpj, telefone, email } = req.body;
    const docFinal = documento || cpf_cnpj;

    if (!nome || !docFinal) {
      return res.status(400).json({ erro: 'Nome e documento são obrigatórios.' });
    }

    const [result] = await db.query(
      'INSERT INTO clientes (nome, documento, telefone, email) VALUES (?, ?, ?, ?)',
      [nome, docFinal, telefone || null, email || null]
    );

    res.status(201).json({
      id: result.insertId,
      nome,
      documento: docFinal,
      telefone: telefone || null,
      email: email || null
    });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Documento já cadastrado.' });
    }
    res.status(500).json({ erro: err.message });
  }
});

// Atualizar cliente
router.put('/:id', autenticarToken, async (req, res) => {
  try {
    const { nome, documento, cpf_cnpj, telefone, email } = req.body;
    const docFinal = documento || cpf_cnpj;

    await db.query(
      'UPDATE clientes SET nome = ?, documento = ?, telefone = ?, email = ? WHERE id = ?',
      [nome, docFinal, telefone || null, email || null, req.params.id]
    );

    res.json({ mensagem: 'Cliente atualizado com sucesso.' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Excluir cliente
router.delete('/:id', autenticarToken, async (req, res) => {
  try {
    await db.query('DELETE FROM clientes WHERE id = ?', [req.params.id]);
    res.json({ mensagem: 'Cliente removido com sucesso.' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;