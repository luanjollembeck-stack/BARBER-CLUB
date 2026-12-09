import { Router } from "express";
import { formasPagamentoController } from "../controller/form-paga.controller.js";

export const formasPagamentoRouter = Router();

formasPagamentoRouter.get("/", formasPagamentoController.getAll);
formasPagamentoRouter.get("/:id", formasPagamentoController.getById);
formasPagamentoRouter.post("/", formasPagamentoController.post);
formasPagamentoRouter.patch("/:id/inativar", formasPagamentoController.inativar);