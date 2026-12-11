import type { Request, Response } from "express";
import { comodidadesService } from "../services/comodidades.service.js";

class ComodidadesController {
  async getAll(request: Request, response: Response) {
    try {
      const comodidades = await comodidadesService.getAll();

      return response.status(200).json(comodidades);
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao buscar comodidades",
      });
    }
  }

  async getDisponiveis(request: Request, response: Response) {
    try {
      const comodidades = await comodidadesService.getDisponiveis();

      return response.status(200).json(comodidades);
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao buscar comodidades disponíveis",
      });
    }
  }

  async getById(
    request: Request<{ id: string }>,
    response: Response
  ) {
    try {
      const { id } = request.params;

      const comodidade = await comodidadesService.getById(id);

      if (comodidade.length === 0) {
        return response.status(404).json({
          message: "Comodidade não encontrada",
        });
      }

      return response.status(200).json(comodidade);
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao buscar comodidade",
      });
    }
  }

  async create(request: Request, response: Response) {
    try {
      const comodidade = await comodidadesService.create(request.body);

      return response.status(201).json(comodidade);
    } catch (error) {
      return response.status(400).json({
        message: "Erro ao cadastrar comodidade",
      });
    }
  }

  async atualizarDisponibilidade(
    request: Request<{ id: string }>,
    response: Response
  ) {
    try {
      const { id } = request.params;
      const { disponivel } = request.body;

      if (typeof disponivel !== "boolean") {
        return response.status(400).json({
          message: "Informe uma disponibilidade válida",
        });
      }

      const atualizado =
        await comodidadesService.atualizarDisponibilidade(id, disponivel);

      if (!atualizado) {
        return response.status(404).json({
          message: "Comodidade não encontrada",
        });
      }

      return response.status(200).json({
        message: "Disponibilidade atualizada com sucesso",
      });
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao atualizar disponibilidade",
      });
    }
  }
}
export const comodidadesController = new ComodidadesController();