import { type Request, type Response } from "express";
import { agendamentosService } from "../services/agendamentos.service.js";

class AgendamentosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await agendamentosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar agendamentos" });
    }
  }

  async getById(request: Request<{ id: string }>, response: Response) {
    try {
      return response.status(200).json(await agendamentosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar agendamento" });
    }
  }

  async getByCliente(request: Request<{ id: string }>, response: Response) {
    try {
      return response.status(200).json(await agendamentosService.getByCliente(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar agendamentos do cliente" });
    }
  }

  async getByFuncionario(request: Request<{ id: string }>, response: Response) {
    try {
      const agendamentos = await agendamentosService.getByFuncionario(
        request.params.id
      );
      return response.status(200).json(agendamentos);
    } catch (error) {
      return response.status(500).json({
        message: "Erro ao buscar agendamentos do funcionário"
      });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const agendamento = await agendamentosService.create(request.body);
      return response.status(201).json(agendamento);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao criar agendamento" });
    }
  }

  async atualizarStatus(request: Request<{ id: string }>, response: Response) {
    try {
      const resultado = await agendamentosService.atualizarStatus(
        request.params.id,
        request.body.status
      );
      return response.status(200).json(resultado);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao atualizar agendamento" });
    }
  }
}

export const agendamentosController = new AgendamentosController();