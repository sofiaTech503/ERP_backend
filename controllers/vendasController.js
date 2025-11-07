import { Venda } from "../models/index.js";

// Buscar todas as vendas
export const getAllVendas = async (req, res) => {
  try {
    const vendas = await Venda.findAll();
    res.json(vendas);
  } catch (error) {
    console.error("Erro ao buscar vendas:", error);
    res.status(500).json({ error: error.message });
  }
};

// Adicionar nova venda
export const addVenda = async (req, res) => {
  const {
    dataVenda,
    nomeCliente,
    produtoVendido,
    categoria,
    quantidade,
    precoUnitario,
    valorTotal
  } = req.body;

  try {
    const novaVenda = await Venda.create({
      dataVenda,
      nomeCliente,
      produtoVendido,
      categoria,
      quantidade,
      precoUnitario,
      valorTotal
    });

    res.status(201).json(novaVenda);
  } catch (error) {
    console.error("Erro ao adicionar venda:", error);
    res.status(500).json({ error: error.message });
  }
};
