import { produtosRepository } from "../repository/produtos.repository.js";
import type { CriarProduto } from "../types/produtos.types.js";

class ProdutosService {
  async getAll() {
    return await produtosRepository.getAll();
  }

  async getById(id: string) {
    return await produtosRepository.getById(id);
  }

  async create(dados: CriarProduto) {
    return await produtosRepository.create(dados);
  }

  async inativarProduto(id: string) {
    return await produtosRepository.inativarProduto(id);
  }
}

export const produtosService = new ProdutosService();