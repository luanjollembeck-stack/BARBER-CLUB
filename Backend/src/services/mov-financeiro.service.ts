import { movimentacoesFinanceirasRepository } from "../repository/mov-financeira.repository.js";
import type { CriarMovimentacaoFinanceira } from "../types/mov-financeiro.types.js";

class MovimentacoesFinanceirasService {
  async getAll() {
    return await movimentacoesFinanceirasRepository.getAll();
  }

  async getById(id: string) {
    return await movimentacoesFinanceirasRepository.getById(id);
  }

  async getByCategoria(id: string) {
    return await movimentacoesFinanceirasRepository.getByCategoria(id);
  }

  async create(dados: CriarMovimentacaoFinanceira) {
    return await movimentacoesFinanceirasRepository.create(dados);
  }
}

export const movimentacoesFinanceirasService = new MovimentacoesFinanceirasService();