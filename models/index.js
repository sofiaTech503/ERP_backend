// models/index.js
import { Sequelize } from "sequelize";
import { initVenda, Venda } from "./Vendas.js";
import { initCliente, Cliente } from "./Clientes.js";
import { initProduto, Produto } from "./Produtos.js";

export const sequelize = new Sequelize("erp_sofiatech", "postgres", "123456", {
  host: "localhost",
  dialect: "postgres",
});

// Inicializa modelos
initCliente(sequelize);
initProduto(sequelize);
initVenda(sequelize);

// Sincroniza tabelas
sequelize.sync({ alter: true })
  .then(() => console.log("Tabelas sincronizadas"))
  .catch(err => console.error("Erro ao sincronizar tabelas:", err));

export { Cliente, Produto, Venda };
