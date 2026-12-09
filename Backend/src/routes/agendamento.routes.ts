import { Router } from "express";
import { agendamentosController } from "../controller/agendamentos.controller.js";

export const agendamentosRouter = Router();

agendamentosRouter.get("/", agendamentosController.getAll);
agendamentosRouter.get("/:id", agendamentosController.getById);
agendamentosRouter.get("/cliente/:id", agendamentosController.getByCliente);
// agendamentosRouter.get("/funcionario/:id", agendamentosController.getByFuncionario);
agendamentosRouter.post("/", agendamentosController.post);
agendamentosRouter.patch("/:id/status", agendamentosController.atualizarStatus);