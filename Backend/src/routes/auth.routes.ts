import { Router } from "express";
import { authController } from "../controller/auth.controller.js";
import { Auth } from "../middleware/Auth.js";

export const authRoutes = Router();

authRoutes.post("/cadastro", authController.cadastro);
authRoutes.post("/login", authController.login);
authRoutes.get("/perfil", Auth, authController.perfil);