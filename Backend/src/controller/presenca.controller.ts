import { type Request, type Response } from "express";
import { presencasService } from "../services/presenca.service.js";

class PresencasController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await presencasService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar presenças" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await presencasService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar presença" });
    }
  }

  async getByFuncionario(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await presencasService.getByFuncionario(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar presenças do funcionário" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const presenca = await presencasService.create(request.body);
      return response.status(201).json(presenca);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao registrar entrada" });
    }
  }

  async registrarSaida(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await presencasService.registrarSaida(request.params.id);
      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(500).json({ message: "Erro ao registrar saída" });
    }
  }
}

export const presencasController = new PresencasController();