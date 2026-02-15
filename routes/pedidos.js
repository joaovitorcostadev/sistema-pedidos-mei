const express = require("express");
const router = express.Router();
const Pedido = require("../models/Pedido");

// Rota para testar
router.get("/", (req, res) => {
  res.send("Rota de pedidos funcionando");
});

// Criar pedido
router.post("/", async (req, res) => {
  try {
    const pedido = new Pedido(req.body);
    await pedido.save();
    res.status(201).json(pedido);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

// Listar pedidos
router.get("/lista", async (req, res) => {
  try {
    const pedidos = await Pedido.find();
    res.json(pedidos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Atualizar status
router.put("/:id", async (req, res) => {
  try {
    const pedido = await Pedido.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(pedido);
  } catch (err) {
    res.status(400).json({ erro: err.message });
  }
});

// Deletar pedido
router.delete("/:id", async (req, res) => {
  try {
    await Pedido.findByIdAndDelete(req.params.id);
    res.json({ mensagem: "Pedido removido" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
