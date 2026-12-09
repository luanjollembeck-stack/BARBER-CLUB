import { Router } from "express";
import { assinaturasController } from "../controller/assinaturas.controller.js";

export const assinaturasRouter = Router();

assinaturasRouter.get("/", assinaturasController.getAll);
assinaturasRouter.get("/:id", assinaturasController.getById);
assinaturasRouter.get("/cliente/:id", assinaturasController.getByCliente);
assinaturasRouter.post("/", assinaturasController.post);
assinaturasRouter.patch("/:id/status", assinaturasController.atualizarStatus);