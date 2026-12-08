import { horariosFuncionariosRepository } from "../repository/hora-func.repository.js";
import type { CriarHorarioFuncionario } from "../types/hora-func.types.js";

class HorariosFuncionariosService {
  async getAll() {
    return await horariosFuncionariosRepository.getAll();
  }

  async getById(id: string) {
    return await horariosFuncionariosRepository.getById(id);
  }

  async getByFuncionario(id: string) {
    return await horariosFuncionariosRepository.getByFuncionario(id);
  }

  async create(dados: CriarHorarioFuncionario) {
    return await horariosFuncionariosRepository.create(dados);
  }

  async inativarHorario(id: string) {
    return await horariosFuncionariosRepository.inativarHorario(id);
  }
}

export const horariosFuncionariosService = new HorariosFuncionariosService();