import express from "express";
import { getAllVendas, addVenda } from "../controllers/vendasController.js";

const router = express.Router();

router.get("/", getAllVendas);    // GET /vendas
router.post("/", addVenda);       // POST /vendas

export default router;
