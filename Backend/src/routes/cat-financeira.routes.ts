import { Router } from "express";
import { categoriasFinanceirasController } from "../controller/cat-financeira.controller.js";

export const categoriasFinanceirasRouter = Router();

categoriasFinanceirasRouter.get("/", categoriasFinanceirasController.getAll);
categoriasFinanceirasRouter.get("/:id", categoriasFinanceirasController.getById);
categoriasFinanceirasRouter.post("/", categoriasFinanceirasController.post);
categoriasFinanceirasRouter.patch("/:id/inativar", categoriasFinanceirasController.inativar);