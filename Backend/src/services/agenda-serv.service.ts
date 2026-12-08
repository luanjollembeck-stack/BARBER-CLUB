import { agendamentoServicosRepository } from "../repository/agenda-serv.repository.js";
import type { CriarAgendamentoServico } from "../types/agenda-serv.types.js";

class AgendamentoServicosService {
  async getAll() {
    return await agendamentoServicosRepository.getAll();
  }

  async getById(id: string) {
    return await agendamentoServicosRepository.getById(id);
  }

  async getByAgendamento(id: string) {
    return await agendamentoServicosRepository.getByAgendamento(id);
  }

  async create(dados: CriarAgendamentoServico) {
    return await agendamentoServicosRepository.create(dados);
  }

  async delete(id: string) {
    return await agendamentoServicosRepository.delete(id);
  }
}

export const agendamentoServicosService = new AgendamentoServicosService();