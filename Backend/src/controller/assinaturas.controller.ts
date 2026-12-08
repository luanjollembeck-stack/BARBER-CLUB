import { type Request, type Response } from "express";
import { assinaturasService } from "../services/assinaturas.service.js";

class AssinaturasController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await assinaturasService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar assinaturas" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await assinaturasService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar assinatura" });
    }
  }

  async getByCliente(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await assinaturasService.getByCliente(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar assinaturas do cliente" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const assinatura = await assinaturasService.create(request.body);
      return response.status(201).json(assinatura);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar assinatura" });
    }
  }

  async atualizarStatus(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await assinaturasService.atualizarStatus(
        request.params.id,
        request.body.status
      );
      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao atualizar assinatura" });
    }
  }
}

export const assinaturasController = new AssinaturasController();