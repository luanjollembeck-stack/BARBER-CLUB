import { Router } from "express";
import { comodidadesController } from "../controller/comodidades.controller.js";

const comodidadesRouter = Router();

comodidadesRouter.get("/", comodidadesController.getAll);
comodidadesRouter.get("/disponiveis", comodidadesController.getDisponiveis);
comodidadesRouter.get("/:id", comodidadesController.getById);
comodidadesRouter.post("/", comodidadesController.create);
comodidadesRouter.patch("/:id/disponibilidade", comodidadesController.atualizarDisponibilidade);

export { comodidadesRouter };