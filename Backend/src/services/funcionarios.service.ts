import { funcionariosRepository } from "../repository/funcionarios.repository.js";
import type { CriarFuncionario } from "../types/funcionarios.types.js";

class FuncionariosService {
  async getAll() {
    return await funcionariosRepository.getAll();
  }

  async getById(id: string) {
    return await funcionariosRepository.getById(id);
  }

  async create(dados: CriarFuncionario) {
    return await funcionariosRepository.create(dados);
  }

  async inativarFuncionario(id: string) {
    return await funcionariosRepository.inativarFuncionario(id);
  }
}

export const funcionariosService = new FuncionariosService();