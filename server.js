import express from "express";
import cors from "cors"; // ✅ importa cors
import vendasRoutes from "./routes/vendasRoutes.js";
import clientesRoutes from "./routes/clientesRoutes.js";
import produtosRoutes from "./routes/produtosRoutes.js";
import { sequelize } from "./models/index.js";

const app = express();
const PORT = 3001;

// Habilita JSON e CORS
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" })); // ✅ permite requisições do frontend

// Rotas
app.use("/vendas", vendasRoutes);
app.use("/clientes", clientesRoutes);
app.use("/produtos", produtosRoutes);

// Rota raiz (status da API)
app.get('/', (req, res) => {
  res.json({
    message: "🚀 API SofiaTech está rodando!",
    documentation: "Acesse /api/[modulo] para endpoints específicos.",
    status: "online"
  });
});

// Sincroniza tabelas e inicia servidor
sequelize.sync({ alter: true })
  .then(() => {
    console.log("Tabelas sincronizadas com sucesso!");
    app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
  })
  .catch(err => console.error("Erro ao conectar ao banco:", err));
