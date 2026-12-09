import { Router } from "express";
import { presencasController } from "../controller/presenca.controller.js";

export const presencasRouter = Router();

presencasRouter.get("/", presencasController.getAll);
presencasRouter.get("/:id", presencasController.getById);
presencasRouter.get("/funcionario/:id", presencasController.getByFuncionario);
presencasRouter.post("/", presencasController.post);
presencasRouter.patch("/:id/saida", presencasController.registrarSaida);