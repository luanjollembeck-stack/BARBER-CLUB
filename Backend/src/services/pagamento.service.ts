import { pagamentosRepository } from "../repository/pagamentos.repository.js";
import type { CriarPagamento, StatusPagamento } from "../types/pagamentos.types.js";

class PagamentosService {
  async getAll() {
    return await pagamentosRepository.getAll();
  }

  async getById(id: string) {
    return await pagamentosRepository.getById(id);
  }

  async getByVenda(id: string) {
    return await pagamentosRepository.getByVenda(id);
  }

  async create(dados: CriarPagamento) {
    return await pagamentosRepository.create(dados);
  }

  async atualizarStatus(id: string, status: StatusPagamento) {
    return await pagamentosRepository.atualizarStatus(id, status);
  }
}

export const pagamentosService = new PagamentosService();