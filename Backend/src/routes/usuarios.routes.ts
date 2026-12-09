import { Router } from "express";
import { usuariosController } from "../controller/usuarios.controller.js";

export const usuariosRouter = Router();

usuariosRouter.get("/", usuariosController.getAll);
usuariosRouter.get("/:id", usuariosController.getById);
usuariosRouter.post("/", usuariosController.post);
usuariosRouter.patch("/:id/inativar", usuariosController.inativarUsuario);