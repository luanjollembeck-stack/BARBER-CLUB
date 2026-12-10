import { vendasRepository } from "../repository/vendas.repository.js";
import type { CriarVenda, StatusVenda } from "../types/venda.types.js";

class VendasService {
  async getAll() {
    return await vendasRepository.getAll();
  }

  async getById(id: string) {
    return await vendasRepository.getById(id);
  }

  async getByCliente(id: string) {
    return await vendasRepository.getByCliente(id);
  }

  async getByFuncionario(id: string) {
  return await vendasRepository.getByFuncionario(id);
}

  async create(dados: CriarVenda) {
    return await vendasRepository.create(dados);
  }

  async atualizarStatus(id: string, status: StatusVenda) {
    return await vendasRepository.atualizarStatus(id, status);
  }
}

export const vendasService = new VendasService();