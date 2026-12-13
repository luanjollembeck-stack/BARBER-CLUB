import { type Request, type Response } from "express";
import { authService } from "../services/auth.service.js";
import { type AuthReq } from "../middleware/Auth.js";

class AuthController {
  async cadastro(request: Request, response: Response) {
    try {
      const resultado = await authService.cadastro(request.body);
      console.log("oi")
      return response.status(201).json(resultado);
    } catch (error) {
      return response.status(400).json({
        message: error instanceof Error
          ? error.message
          : "Erro ao realizar cadastro",
      });
    }
  }

  async login(request: Request, response: Response) {
    try {
      const resultado = await authService.login(request.body);

      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(401).json({
        message: error instanceof Error
          ? error.message
          : "Erro ao realizar login",
      });
    }
  }

  async perfil(request: AuthReq, response: Response) {
    try {
      return response.status(200).json({
        usuario: request.user,
      });
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao buscar perfil",
      });
    }
  }
}

export const authController = new AuthController();