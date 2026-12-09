import { Router } from "express";
import { reservasProdutosController } from "../controller/res-produto.controller.js";

export const reservasProdutosRouter = Router();

reservasProdutosRouter.get("/", reservasProdutosController.getAll);
reservasProdutosRouter.get("/:id", reservasProdutosController.getById);
reservasProdutosRouter.get("/cliente/:id", reservasProdutosController.getByCliente);
// reservasProdutosRouter.get("/produto/:id", reservasProdutosController.getByProduto);
reservasProdutosRouter.post("/", reservasProdutosController.post);
reservasProdutosRouter.patch("/:id/status", reservasProdutosController.atualizarStatus);