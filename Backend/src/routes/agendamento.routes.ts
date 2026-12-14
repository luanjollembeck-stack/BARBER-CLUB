
import { Router } from "express";
import { agendamentosController } from "../controller/agendamentos.controller.js";

export const agendamentosRouter = Router();

// Rotas específicas primeiro
agendamentosRouter.get("/dashboard", agendamentosController.getDashboardByData);
agendamentosRouter.get("/cliente/:id", agendamentosController.getByCliente);
agendamentosRouter.get("/funcionario/:id", agendamentosController.getByFuncionario);

// Rotas gerais
agendamentosRouter.get("/", agendamentosController.getAll);
agendamentosRouter.get("/:id", agendamentosController.getById);
agendamentosRouter.post("/", agendamentosController.post);
agendamentosRouter.patch("/:id/status", agendamentosController.atualizarStatus);
