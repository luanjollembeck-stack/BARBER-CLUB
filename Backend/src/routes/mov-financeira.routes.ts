import { Router } from "express";
import { movimentacoesFinanceirasController } from "../controller/mov-financeira.controller.js";

export const movimentacoesFinanceirasRouter = Router();

movimentacoesFinanceirasRouter.get("/", movimentacoesFinanceirasController.getAll);
movimentacoesFinanceirasRouter.get("/:id", movimentacoesFinanceirasController.getById);
movimentacoesFinanceirasRouter.get("/categoria/:id", movimentacoesFinanceirasController.getByCategoria);
movimentacoesFinanceirasRouter.post("/", movimentacoesFinanceirasController.post);