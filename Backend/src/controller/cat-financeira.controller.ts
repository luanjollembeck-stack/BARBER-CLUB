import { type Request, type Response } from "express";
import { categoriasFinanceirasService } from "../services/cat-financeiro.service.js";

class CategoriasFinanceirasController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await categoriasFinanceirasService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar categorias financeiras" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await categoriasFinanceirasService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar categoria financeira" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const categoria = await categoriasFinanceirasService.create(request.body);
      return response.status(201).json(categoria);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar categoria financeira" });
    }
  }

  async inativar(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await categoriasFinanceirasService.inativarCategoria(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao inativar categoria financeira" });
    }
  }
}

export const categoriasFinanceirasController = new CategoriasFinanceirasController();