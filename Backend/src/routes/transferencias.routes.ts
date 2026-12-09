import { Router } from "express";
import { transferenciasController } from "../controller/transferencias.controller.js";

export const transferenciasRouter = Router();

transferenciasRouter.get("/", transferenciasController.getAll);
transferenciasRouter.get("/:id", transferenciasController.getById);
transferenciasRouter.post("/", transferenciasController.post);
transferenciasRouter.delete("/:id", transferenciasController.delete);