import { type Request, type Response } from "express";
import { movimentacoesEstoqueService } from "../services/mov-estoque.service.js";

class MovimentacoesEstoqueController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await movimentacoesEstoqueService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar movimentações" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await movimentacoesEstoqueService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar movimentação" });
    }
  }

  async getByProduto(request: Request<{id: string   }>, response: Response) {
    try {
      return response.status(200).json(await movimentacoesEstoqueService.getByProduto(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar movimentações do produto" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const movimentacao = await movimentacoesEstoqueService.create(request.body);
      return response.status(201).json(movimentacao);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao registrar movimentação" });
    }
  }
}

export const movimentacoesEstoqueController = new MovimentacoesEstoqueController();