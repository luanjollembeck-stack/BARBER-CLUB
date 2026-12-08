import { type Request, type Response } from "express";
import { avaliacoesService } from "../services/avaliacao.service.js";

class AvaliacoesController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await avaliacoesService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar avaliações" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await avaliacoesService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar avaliação" });
    }
  }

  async getByAgendamento(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await avaliacoesService.getByAgendamento(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar avaliação do agendamento" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const avaliacao = await avaliacoesService.create(request.body);
      return response.status(201).json(avaliacao);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar avaliação" });
    }
  }

  async delete(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await avaliacoesService.delete(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao excluir avaliação" });
    }
  }
}

export const avaliacoesController = new AvaliacoesController();