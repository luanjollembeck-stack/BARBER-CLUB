import { type Request, type Response } from "express";
import { agendamentoServicosService } from "../services/agenda-serv.service.js";

class AgendamentoServicosController {
  async getAll(request: Request, response: Response) {
    try {
      return response.status(200).json(await agendamentoServicosService.getAll());
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar serviços dos agendamentos" });
    }
  }

  async getById(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await agendamentoServicosService.getById(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar registro" });
    }
  }

  async getByAgendamento(request: Request<{id: string}>, response: Response) {
    try {
      return response.status(200).json(await agendamentoServicosService.getByAgendamento(request.params.id));
    } catch (error) {
      return response.status(500).json({ message: "Erro ao buscar serviços do agendamento" });
    }
  }

  async post(request: Request, response: Response) {
    try {
      const registro = await agendamentoServicosService.create(request.body);
      return response.status(201).json(registro);
    } catch (error) {
      return response.status(400).json({ message: "Erro ao adicionar serviço ao agendamento" });
    }
  }

  async delete(request: Request<{id: string}>, response: Response) {
    try {
      const resultado = await agendamentoServicosService.delete(request.params.id);
      return response.status(200).json({ sucesso: resultado });
    } catch (error) {
      return response.status(500).json({ message: "Erro ao remover serviço do agendamento" });
    }
  }
}

export const agendamentoServicosController = new AgendamentoServicosController();