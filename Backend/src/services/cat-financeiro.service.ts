import { categoriasFinanceirasRepository } from "../repository/cat-financeiro.repository.js";
import type { CriarCategoriaFinanceira } from "../types/cat-financeiro.types.js";

class CategoriasFinanceirasService {
  async getAll() {
    return await categoriasFinanceirasRepository.getAll();
  }

  async getById(id: string) {
    return await categoriasFinanceirasRepository.getById(id);
  }

  async create(dados: CriarCategoriaFinanceira) {
    return await categoriasFinanceirasRepository.create(dados);
  }

  async inativarCategoria(id: string) {
    return await categoriasFinanceirasRepository.inativarCategoria(id);
  }
}

export const categoriasFinanceirasService = new CategoriasFinanceirasService();