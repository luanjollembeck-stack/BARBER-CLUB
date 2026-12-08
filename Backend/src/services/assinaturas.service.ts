import { assinaturasRepository } from "../repository/assinatura.repository.js";
import type { CriarAssinatura, StatusAssinatura } from "../types/assinatura.types.js";

class AssinaturasService {
  async getAll() {
    return await assinaturasRepository.getAll();
  }

  async getById(id: string) {
    return await assinaturasRepository.getById(id);
  }

  async getByCliente(id: string) {
    return await assinaturasRepository.getByCliente(id);
  }

  async create(dados: CriarAssinatura) {
    return await assinaturasRepository.create(dados);
  }

  async atualizarStatus(id: string, status: StatusAssinatura) {
    return await assinaturasRepository.atualizarStatus(id, status);
  }
}

export const assinaturasService = new AssinaturasService();