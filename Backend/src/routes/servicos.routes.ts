import { Router } from "express";
import { servicosController } from "../controller/servicos.controller.js";

export const servicosRouter = Router();

servicosRouter.get("/", servicosController.getAll);
servicosRouter.get("/:id", servicosController.getById);
servicosRouter.post("/", servicosController.post);
servicosRouter.patch("/:id/inativar", servicosController.inativarServico);