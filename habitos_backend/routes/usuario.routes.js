const express = require('express');
const router = express.Router();

// IMPORTAÇÃO CORRETA DO MODEL
const Usuario = require('../models/usuario');

// Criar usuário
router.post('/', async (req, res) => {
  try {
    const usuario = await Usuario.create(req.body);
    res.status(201).json(usuario);
  } catch (err) {
    console.error('Erro POST /usuarios:', err);
    res.status(400).json({ erro: err.message });
  }
});

// Listar usuários
router.get('/', async (req, res) => {
  try {
    const usuarios = await Usuario.findAll();
    res.json(usuarios);
  } catch (err) {
    console.error('Erro GET /usuarios:', err);
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;