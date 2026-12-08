import { movimentacoesEstoqueRepository } from "../repository/mov-estoque.repository.js";
import type { CriarMovimentacaoEstoque } from "../types/mov-estoque.js";

class MovimentacoesEstoqueService {
  async getAll() {
    return await movimentacoesEstoqueRepository.getAll();
  }

  async getById(id: string) {
    return await movimentacoesEstoqueRepository.getById(id);
  }

  async getByProduto(id: string) {
    return await movimentacoesEstoqueRepository.getByProduto(id);
  }

  async create(dados: CriarMovimentacaoEstoque) {
    return await movimentacoesEstoqueRepository.create(dados);
  }
}

export const movimentacoesEstoqueService = new MovimentacoesEstoqueService();