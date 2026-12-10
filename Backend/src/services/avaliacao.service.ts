import { avaliacoesRepository } from "../repository/avaliacao.repository.js";
import type { CriarAvaliacao } from "../types/avaliacao.types.js";

class AvaliacoesService {
  async getAll() {
    return await avaliacoesRepository.getAll();
  }

  async getById(id: string) {
    return await avaliacoesRepository.getById(id);
  }

  async getByAgendamento(id: string) {
    return await avaliacoesRepository.getByAgendamento(id);
  }

  async getByCliente(id: string) {
  return await avaliacoesRepository.getByCliente(id);
}

  async getByFuncionario(id: string) {
    return await avaliacoesRepository.getByFuncionario(id);
  }

  async create(dados: CriarAvaliacao) {
    return await avaliacoesRepository.create(dados);
  }

  async delete(id: string) {
    return await avaliacoesRepository.delete(id);
  }
}

export const avaliacoesService = new AvaliacoesService();