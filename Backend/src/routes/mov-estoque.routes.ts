import { Router } from "express";
import { movimentacoesEstoqueController } from "../controller/mov-estoque.controller.js";

export const movimentacoesEstoqueRouter = Router();

movimentacoesEstoqueRouter.get("/", movimentacoesEstoqueController.getAll);
movimentacoesEstoqueRouter.get("/:id", movimentacoesEstoqueController.getById);
movimentacoesEstoqueRouter.get("/produto/:id", movimentacoesEstoqueController.getByProduto);
movimentacoesEstoqueRouter.post("/", movimentacoesEstoqueController.post);