import { type Request, type Response } from "express";
import { servicosService } from "../services/servicos.service.js";

class ServicosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await servicosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar serviços" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await servicosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar serviço" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const servico = await servicosService.create(request.body);
      return response.status(201).json(servico);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar serviço" });
    }
  }

  async inativarServico(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await servicosService.inativarServico(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar serviço" });
    }
  }
}

export const servicosController = new ServicosController();