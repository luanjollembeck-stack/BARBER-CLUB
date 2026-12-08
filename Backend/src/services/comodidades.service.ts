import { comodidadesRepository } from "../repository/comodidade.types.js";
import type { CriarComodidade } from "../types/comodidade.types.js";

class ComodidadesService {
  async getAll() {
    return await comodidadesRepository.getAll();
  }

  async getDisponiveis() {
    return await comodidadesRepository.getDisponiveis();
  }

  async getById(id: string) {
    return await comodidadesRepository.getById(id);
  }

  async create(dados: CriarComodidade) {
    return await comodidadesRepository.create(dados);
  }

  async atualizarDisponibilidade(id: string, disponivel: boolean) {
    return await comodidadesRepository.atualizarDisponibilidade(id, disponivel);
  }
}

export const comodidadesService = new ComodidadesService();