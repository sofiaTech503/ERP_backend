import express from "express";
import { getAllClientes, addCliente } from "../controllers/clientesController.js";

const router = express.Router();

router.get("/", getAllClientes);
router.post("/", addCliente);

export default router;
