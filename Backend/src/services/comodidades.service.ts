import { comodidadesRepository } from "../repository/comodidade.repository.js";
import type {
  Comodidade,
  CriarComodidade,
} from "../types/comodidade.types.js";

class ComodidadesService {
  async getAll(): Promise<Comodidade[]> {
    return await comodidadesRepository.getAll();
  }

  async getDisponiveis(): Promise<Comodidade[]> {
    return await comodidadesRepository.getDisponiveis();
  }

  async getById(id: string): Promise<Comodidade[]> {
    return await comodidadesRepository.getById(id);
  }

  async create(dados: CriarComodidade): Promise<Comodidade> {
    return await comodidadesRepository.create(dados);
  }

  async atualizarDisponibilidade(
    id: string,
    disponivel: boolean
  ): Promise<boolean> {
    return await comodidadesRepository.atualizarDisponibilidade(
      id,
      disponivel
    );
  }
}

export const comodidadesService = new ComodidadesService();