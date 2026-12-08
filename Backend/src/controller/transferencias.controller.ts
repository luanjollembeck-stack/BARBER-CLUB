import { type Request, type Response } from "express";
import { transferenciasService } from "../services/transferencias.service.js";

class TransferenciasController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await transferenciasService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar transferências" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await transferenciasService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar transferência" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const transferencia = await transferenciasService.create(request.body);
      return response.status(201).json(transferencia);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao registrar transferência" });
    }
  }

  async delete(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await transferenciasService.delete(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao excluir transferência" });
    }
  }
}

export const transferenciasController = new TransferenciasController();