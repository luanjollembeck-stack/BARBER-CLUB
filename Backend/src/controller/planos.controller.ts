import { type Request, type Response } from "express";
import { planosService } from "../services/planos.service.js";

class PlanosController {
  async getAll(request: Request, response: Response) {
    try {
      const planos = await planosService.getAll();

      return response.status(200).json(planos);
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao buscar planos",
      });
    }
  }

  async getById(
    request: Request<{ id: string }>,
    response: Response
  ) {
    try {
      const plano = await planosService.getById(request.params.id);

      if (!plano) {
        return response.status(404).json({
          message: "Plano não encontrado",
        });
      }

      return response.status(200).json(plano);
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao buscar plano",
      });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const plano = await planosService.create(request.body);

      return response.status(201).json(plano);
    } catch (error) {
      return response.status(400).json({
        message: "Erro ao cadastrar plano",
      });
    }
  }

  async inativar(
    request: Request<{ id: string }>,
    response: Response
  ) {
    try {
      const resultado = await planosService.inativarPlano(
        request.params.id
      );

      return response.status(200).json({
        sucesso: resultado,
      });
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao inativar plano",
      });
    }
  }
}

export const planosController = new PlanosController();