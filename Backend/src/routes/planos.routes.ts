import { Router } from "express";
import { planosController } from "../controller/planos.controller.js";

export const planosRouter = Router();

planosRouter.get("/", planosController.getAll);
planosRouter.get("/:id", planosController.getById);
planosRouter.post("/", planosController.post);
planosRouter.patch("/:id/inativar", planosController.inativar);