const express = require('express');
const router = express.Router();

// IMPORTAÇÕES CORRETAS
const Habito = require('../models/habito');
const Usuario = require('../models/usuario');

// Criar hábito
router.post('/', async (req, res) => {
  try {
    const habito = await Habito.create(req.body);
    res.status(201).json(habito);
  } catch (err) {
    console.error('Erro POST /habitos:', err);
    res.status(400).json({ erro: err.message });
  }
});

// Listar hábitos
router.get('/', async (req, res) => {
  try {
    const habitos = await Habito.findAll({ include: Usuario });
    res.json(habitos);
  } catch (err) {
    console.error('Erro GET /habitos:', err);
    res.status(500).json({ erro: err.message });
  }
});

// Atualizar hábito
router.put('/:id', async (req, res) => {
  try {
    const habito = await Habito.findByPk(req.params.id);

    if (!habito) {
      return res.status(404).json({ erro: 'Hábito não encontrado' });
    }

    await habito.update(req.body);
    res.json(habito);
  } catch (err) {
    console.error('Erro PUT /habitos/:id:', err);
    res.status(400).json({ erro: err.message });
  }
});

// Deletar hábito
router.delete('/:id', async (req, res) => {
  try {
    const habito = await Habito.findByPk(req.params.id);

    if (!habito) {
      return res.status(404).json({ erro: 'Hábito não encontrado' });
    }

    await habito.destroy();
    res.json({ mensagem: 'Hábito removido com sucesso.' });
  } catch (err) {
    console.error('Erro DELETE /habitos/:id:', err);
    res.status(400).json({ erro: err.message });
  }
});

module.exports = router;