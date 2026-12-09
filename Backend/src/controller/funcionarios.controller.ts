import { type Request, type Response } from "express";
import { funcionariosService } from "../services/funcionarios.service.js";

class FuncionariosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await funcionariosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar funcionários" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await funcionariosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar funcionário" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const funcionario = await funcionariosService.create(request.body);
      return response.status(201).json(funcionario);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar funcionário" });
    }
  }

  async inativarFuncionario(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await funcionariosService.inativarFuncionario(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar funcionário" });
    }
  }
}

export const funcionariosController = new FuncionariosController();