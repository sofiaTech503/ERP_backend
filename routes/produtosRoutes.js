import express from "express";
import { getAllProdutos, addProduto } from "../controllers/produtosController.js";

const router = express.Router();

router.get("/", getAllProdutos);
router.post("/", addProduto);

export default router;
