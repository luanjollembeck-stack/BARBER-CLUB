import { Router } from "express";
import { funcionariosController } from "../controller/funcionarios.controller.js";

export const funcionariosRouter = Router();

funcionariosRouter.get("/", funcionariosController.getAll);
funcionariosRouter.get("/:id", funcionariosController.getById);
funcionariosRouter.post("/", funcionariosController.post);
funcionariosRouter.patch("/:id/inativar", funcionariosController.inativarFuncionario);