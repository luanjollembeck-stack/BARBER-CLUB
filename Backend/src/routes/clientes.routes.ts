import { Router } from "express";
import { clientesController } from "../controller/clientes.controller.js";

export const clientesRouter = Router();

clientesRouter.get("/", clientesController.getAll);
clientesRouter.get("/:id", clientesController.getById);
clientesRouter.post("/", clientesController.post);
clientesRouter.patch("/:id/inativar", clientesController.inativarCliente);