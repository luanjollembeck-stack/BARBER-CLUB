import { type Request, type Response } from "express";
import { estabelecimentoService } from "../services/estabelecimento.service.js";

class EstabelecimentoController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await estabelecimentoService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar estabelecimento" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await estabelecimentoService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar estabelecimento" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const estabelecimento = await estabelecimentoService.create(request.body);
      return response.status(201).json(estabelecimento);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar estabelecimento" });
    }
  }

  async update(request: Request<{id: string}>, response: Response) {
    try {
      const estabelecimento = await estabelecimentoService.update(
        request.params.id,
        request.body
      );
      return response.status(200).json(estabelecimento);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao atualizar estabelecimento" });
    }
  }
}

export const estabelecimentoController = new EstabelecimentoController();