import { reservasProdutosRepository } from "../repository/res-produtos.repository.js";
import type { CriarReservaProduto, StatusReserva } from "../types/res-produto.types.js";

class ReservasProdutosService {
  async getAll() {
    return await reservasProdutosRepository.getAll();
  }

  async getById(id: string) {
    return await reservasProdutosRepository.getById(id);
  }

  async getByCliente(id: string) {
    return await reservasProdutosRepository.getByCliente(id);
  }

  async getByProduto(id: string) {
  return await reservasProdutosRepository.getByProduto(id);
}

  async create(dados: CriarReservaProduto) {
    return await reservasProdutosRepository.create(dados);
  }

  async atualizarStatus(id: string, status: StatusReserva) {
    return await reservasProdutosRepository.atualizarStatus(id, status);
  }
}

export const reservasProdutosService = new ReservasProdutosService();