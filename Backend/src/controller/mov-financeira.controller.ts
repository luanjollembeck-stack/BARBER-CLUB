import { type Request, type Response } from "express";
import { movimentacoesFinanceirasService } from "../services/mov-financeiro.service.js";

class MovimentacoesFinanceirasController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await movimentacoesFinanceirasService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar movimentações financeiras" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await movimentacoesFinanceirasService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar movimentação financeira" });
    }
  }

  async getByCategoria(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await movimentacoesFinanceirasService.getByCategoria(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar movimentações da categoria" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const movimentacao = await movimentacoesFinanceirasService.create(request.body);
      return response.status(201).json(movimentacao);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao registrar movimentação financeira" });
    }
  }
}

export const movimentacoesFinanceirasController = new MovimentacoesFinanceirasController();