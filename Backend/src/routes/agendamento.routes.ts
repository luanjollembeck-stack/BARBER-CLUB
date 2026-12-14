
import { Router } from "express";
import { agendamentosController } from "../controller/agendamentos.controller.js";
import { Auth } from "../middleware/Auth.js";

export const agendamentosRouter = Router();

// Rotas específicas
agendamentosRouter.get("/dashboard", agendamentosController.getDashboardByData);
agendamentosRouter.get("/cliente/:id", agendamentosController.getByCliente);
agendamentosRouter.get("/funcionario/:id", agendamentosController.getByFuncionario);

// Rotas gerais
agendamentosRouter.get("/", agendamentosController.getAll);
agendamentosRouter.get("/:id", agendamentosController.getById);

// Criar agendamento com autenticação
agendamentosRouter.post("/", Auth, agendamentosController.post);
agendamentosRouter.patch("/:id/status", agendamentosController.atualizarStatus);
