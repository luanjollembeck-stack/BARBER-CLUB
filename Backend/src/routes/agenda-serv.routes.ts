import { Router } from "express";
import { agendamentoServicosController } from "../controller/agenda-serv.controller.js";

export const agendamentoServicosRouter = Router();

agendamentoServicosRouter.get("/", agendamentoServicosController.getAll);
agendamentoServicosRouter.get("/:id", agendamentoServicosController.getById);
agendamentoServicosRouter.get("/agendamento/:id", agendamentoServicosController.getByAgendamento);
agendamentoServicosRouter.post("/", agendamentoServicosController.post);
agendamentoServicosRouter.delete("/:id", agendamentoServicosController.delete);