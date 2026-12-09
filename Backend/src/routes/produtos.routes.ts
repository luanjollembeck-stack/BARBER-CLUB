import { Router } from "express";
import { produtosController } from "../controller/produtos.controller.js";

export const produtosRouter = Router();

produtosRouter.get("/", produtosController.getAll);
produtosRouter.get("/:id", produtosController.getById);
produtosRouter.post("/", produtosController.post);
produtosRouter.patch("/:id/inativar", produtosController.inativar);