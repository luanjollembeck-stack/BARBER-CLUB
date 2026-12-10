import { Router } from "express";
import { AuthController } from "../controller/usuarios.controller.js";

export const AuthRouter = Router();

AuthRouter.get("/", usuariosController.getAll);