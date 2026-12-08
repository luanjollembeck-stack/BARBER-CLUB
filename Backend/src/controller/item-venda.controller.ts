import { type Request, type Response } from "express";
import { itensVendaService } from "../services/item-venda.service.js";

class ItensVendaController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await itensVendaService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar itens de venda" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await itensVendaService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar item de venda" });
    }
  }

  async getByVenda(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await itensVendaService.getByVenda(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar itens da venda" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const item = await itensVendaService.create(request.body);
      return response.status(201).json(item);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar item de venda" });
    }
  }

  async delete(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await itensVendaService.delete(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao excluir item de venda" });
    }
  }
}

export const itensVendaController = new ItensVendaController();