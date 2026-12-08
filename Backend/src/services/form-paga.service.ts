import { formasPagamentoRepository } from "../repository/form-paga.repository.js";
import type { CriarFormaPagamento } from "../types/form-paga.types.js";

class FormasPagamentoService {
  async getAll() {
    return await formasPagamentoRepository.getAll();
  }

  async getById(id: string) {
    return await formasPagamentoRepository.getById(id);
  }

  async create(dados: CriarFormaPagamento) {
    return await formasPagamentoRepository.create(dados);
  }

  async inativarFormaPagamento(id: string) {
    return await formasPagamentoRepository.inativarFormaPagamento(id);
  }
}

export const formasPagamentoService = new FormasPagamentoService();