import { presencasRepository } from "../repository/presenca.repository.js";
import type { CriarPresenca } from "../types/presenca.types.js";

class PresencasService {
  async getAll() {
    return await presencasRepository.getAll();
  }

  async getById(id: string) {
    return await presencasRepository.getById(id);
  }

  async getByFuncionario(id: string) {
    return await presencasRepository.getByFuncionario(id);
  }

  async create(dados: CriarPresenca) {
    return await presencasRepository.create(dados);
  }

  async registrarSaida(id: string) {
    return await presencasRepository.registrarSaida(id);
  }
}

export const presencasService = new PresencasService();