import { type Request, type Response } from "express";
import { comodidadesService } from "../services/comodidades.service.js";

class ComodidadesController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await comodidadesService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar comodidades" });
    }
  }

  async getDisponiveis(request: Request, response: Response) {
    try {
      return response.status(200).json(await comodidadesService.getDisponiveis());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar comodidades disponíveis" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await comodidadesService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar comodidade" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const comodidade = await comodidadesService.create(request.body);
      return response.status(201).json(comodidade);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao cadastrar comodidade" });
    }
  }

  async atualizarDisponibilidade(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await comodidadesService.atualizarDisponibilidade(
        request.params.id,
        request.body.disponivel
      );
      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao atualizar disponibilidade" });
    }
  }
}

export const comodidadesController = new ComodidadesController();