import { Router } from "express";
import { vendasController } from "../controller/vendas.controller.js";

export const vendasRouter = Router();

vendasRouter.get("/", vendasController.getAll);
vendasRouter.get("/:id", vendasController.getById);
vendasRouter.get("/cliente/:id", vendasController.getByCliente);
// vendasRouter.get("/funcionario/:id", vendasController.getByFuncionario);
vendasRouter.post("/", vendasController.post);
vendasRouter.patch("/:id/status", vendasController.atualizarStatus);