import { planosRepository } from "../repository/planos.repository.js";
import type { CriarPlano } from "../types/planos.types.js";

class PlanosService {
  async getAll() {
    return await planosRepository.getAll();
  }

  async getById(id: string) {
    return await planosRepository.getById(id);
  }

  async create(dados: CriarPlano) {
    return await planosRepository.create(dados);
  }

  async inativarPlano(id: string) {
    return await planosRepository.inativarPlano(id);
  }
}

export const planosService = new PlanosService();