const express = require('express');
const db = require('../config/db');
const autenticarToken = require('../middlewares/auth');

const router = express.Router();

// Listar OS (com filtros para relatórios)
router.get('/', autenticarToken, async (req, res) => {
  try {
    const { status, tecnico_id, data_inicio, data_fim } = req.query;
    let sql = `
      SELECT os.*,
             c.nome AS cliente_nome,
             e.tipo AS equipamento_tipo,
             e.marca_modelo AS equipamento_modelo,
             u.nome AS tecnico_nome
      FROM ordens_servico os
      INNER JOIN clientes c ON os.cliente_id = c.id
      INNER JOIN equipamentos e ON os.equipamento_id = e.id
      LEFT JOIN usuarios u ON os.tecnico_id = u.id
      WHERE 1=1
    `;
    const params = [];

    if (status) {
      sql += ' AND os.status = ?';
      params.push(status);
    }
    if (tecnico_id) {
      sql += ' AND os.tecnico_id = ?';
      params.push(tecnico_id);
    }
    if (data_inicio) {
      sql += ' AND DATE(os.data_abertura) >= ?';
      params.push(data_inicio);
    }
    if (data_fim) {
      sql += ' AND DATE(os.data_abertura) <= ?';
      params.push(data_fim);
    }

    sql += ' ORDER BY os.id DESC';
    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Abrir OS
router.post('/', autenticarToken, async (req, res) => {
  try {
    const { cliente_id, equipamento_id, tecnico_id, descricao_problema } = req.body;
    if (!cliente_id || !equipamento_id || !descricao_problema) {
      return res.status(400).json({ erro: 'Cliente, equipamento e descrição são obrigatórios.' });
    }

    const [result] = await db.query(
      'INSERT INTO ordens_servico (cliente_id, equipamento_id, tecnico_id, descricao_problema) VALUES (?, ?, ?, ?)',
      [cliente_id, equipamento_id, tecnico_id || null, descricao_problema]
    );
    res.status(201).json({ id: result.insertId, status: 'aberta' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Atualizar status / técnico da OS
router.patch('/:id/status', autenticarToken, async (req, res) => {
  try {
    const { status, tecnico_id } = req.body;
    const statusPermitidos = ['aberta', 'em_andamento', 'aguardando_peca', 'concluida', 'cancelada'];

    if (!statusPermitidos.includes(status)) {
      return res.status(400).json({ erro: 'Status inválido.' });
    }

    await db.query(
      'UPDATE ordens_servico SET status = ?, tecnico_id = COALESCE(?, tecnico_id) WHERE id = ?',
      [status, tecnico_id || null, req.params.id]
    );
    res.json({ mensagem: 'Status da OS atualizado com sucesso.' });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;