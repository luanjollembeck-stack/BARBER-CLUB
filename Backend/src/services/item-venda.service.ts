import { itensVendaRepository } from "../repository/item-venda.repository.js";
import type { CriarItemVenda } from "../types/item-venda.js";

class ItensVendaService {
  async getAll() {
    return await itensVendaRepository.getAll();
  }

  async getById(id: string) {
    return await itensVendaRepository.getById(id);
  }

  async getByVenda(id: string) {
    return await itensVendaRepository.getByVenda(id);
  }

  async create(dados: CriarItemVenda) {
    return await itensVendaRepository.create(dados);
  }

  async delete(id: string) {
    return await itensVendaRepository.delete(id);
  }
}

export const itensVendaService = new ItensVendaService();