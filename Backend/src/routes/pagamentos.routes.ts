import { Router } from "express";
import { pagamentosController } from "../controller/pagamentos.controller.js";

export const pagamentosRouter = Router();

pagamentosRouter.get("/", pagamentosController.getAll);
pagamentosRouter.get("/:id", pagamentosController.getById);
pagamentosRouter.get("/venda/:id", pagamentosController.getByVenda);
pagamentosRouter.post("/", pagamentosController.post);
pagamentosRouter.patch("/:id/status", pagamentosController.atualizarStatus);