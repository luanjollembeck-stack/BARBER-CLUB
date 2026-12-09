import { Router } from "express";
import { avaliacoesController } from "../controller/avaliacao.controller.js";

export const avaliacoesRouter = Router();

avaliacoesRouter.get("/", avaliacoesController.getAll);
avaliacoesRouter.get("/:id", avaliacoesController.getById);
avaliacoesRouter.get("/:id", avaliacoesController.getByAgendamento);
// avaliacoesRouter.get("/cliente/:id", avaliacoesController.getByCliente);
// avaliacoesRouter.get("/funcionario/:id", avaliacoesController.getByFuncionario);
avaliacoesRouter.post("/", avaliacoesController.post);