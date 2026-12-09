import { type Request, type Response } from "express";
import { usuariosService } from "../services/usuarios.service.js";

class UsuariosController {
  async getAll(request: Request, response: Response) {
    try {
      const usuarios = await usuariosService.getAll();
      return response.status(200).json(usuarios);
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar usuários" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      const usuario = await usuariosService.getById(request.params.id);
      return response.status(200).json(usuario);
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar usuário" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const usuario = await usuariosService.create(request.body);
      return response.status(201).json(usuario);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar usuário" });
    }
  }

  async inativarUsuario(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await usuariosService.inativarUsuario(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar usuário" });
    }
  }
}

export const usuariosController = new UsuariosController();