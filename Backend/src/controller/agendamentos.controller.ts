
import { type Request, type Response } from "express";

import { agendamentosService } from "../services/agendamentos.service.js";

class AgendamentosController {
  async getAll(request: Request, response: Response) {
    try {
      const agendamentos = await agendamentosService.getAll();

      return response.status(200).json(agendamentos);
    } catch {
      return response.status(500).json({
        message: "Erro ao buscar agendamentos",
      });
    }
  }

  async getById(request: Request<{ id: string }>, response: Response) {
    try {
      const agendamento = await agendamentosService.getById(
        request.params.id
      );

      return response.status(200).json(agendamento);
    } catch {
      return response.status(500).json({
        message: "Erro ao buscar agendamento",
      });
    }
  }

  async getByCliente(request: Request<{ id: string }>, response: Response) {
    try {
      const agendamentos = await agendamentosService.getByCliente(
        request.params.id
      );

      return response.status(200).json(agendamentos);
    } catch {
      return response.status(500).json({
        message: "Erro ao buscar agendamentos do cliente",
      });
    }
  }

  async getByFuncionario(
    request: Request<{ id: string }>,
    response: Response
  ) {
    try {
      const agendamentos = await agendamentosService.getByFuncionario(
        request.params.id
      );

      return response.status(200).json(agendamentos);
    } catch {
      return response.status(500).json({
        message: "Erro ao buscar agendamentos do funcionário",
      });
    }
  }

  async getDashboardByData(
    request: Request<{}, {}, {}, { data?: string }>,
    response: Response
  ) {
    try {
      const { data } = request.query;

      if (!data) {
        return response.status(400).json({
          message: "Informe a data dos agendamentos",
        });
      }

      const agendamentos =
        await agendamentosService.getDashboardByData(data);

      return response.status(200).json(agendamentos);
    } catch {
      return response.status(500).json({
        message: "Erro ao buscar agendamentos da dashboard",
      });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const agendamento = await agendamentosService.create(request.body);

      return response.status(201).json(agendamento);
    } catch {
      return response.status(400).json({
        message: "Erro ao criar agendamento",
      });
    }
  }

  async atualizarStatus(
    request: Request<{ id: string }>,
    response: Response
  ) {
    try {
      const { status } = request.body;

      if (!["marcado", "concluido", "cancelado"].includes(status)) {
        return response.status(400).json({
          message: "Status inválido",
        });
      }

      const resultado = await agendamentosService.atualizarStatus(
        request.params.id,
        status
      );

      if (!resultado) {
        return response.status(404).json({
          message: "Agendamento não encontrado",
        });
      }

      return response.status(200).json({
        message: "Status atualizado com sucesso",
      });
    } catch {
      return response.status(400).json({
        message: "Erro ao atualizar agendamento",
      });
    }
  }
}

export const agendamentosController = new AgendamentosController();
