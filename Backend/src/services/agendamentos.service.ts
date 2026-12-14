
import { agendamentosRepository } from "../repository/agendamento.repository.js";

import type {
  CriarAgendamento,
  StatusAgendamento,
} from "../types/agendamento.types.js";

class AgendamentosService {
  async getAll() {
    return await agendamentosRepository.getAll();
  }

  async getById(id: string) {
    return await agendamentosRepository.getById(id);
  }

  async getByCliente(id: string) {
    return await agendamentosRepository.getByCliente(id);
  }

  async getByFuncionario(id: string) {
    return await agendamentosRepository.getByFuncionario(id);
  }

  async getDashboardByData(data: string) {
    return await agendamentosRepository.getDashboardByData(data);
  }

  async create(dados: CriarAgendamento) {
    return await agendamentosRepository.create(dados);
  }

  async atualizarStatus(id: string, status: StatusAgendamento) {
    return await agendamentosRepository.atualizarStatus(id, status);
  }
}

export const agendamentosService = new AgendamentosService();
