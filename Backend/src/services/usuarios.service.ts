import { usuariosRepository } from "../repository/usuarios.repository.js";
import type { CriarUsuario } from "../types/usuarios.types.js";

class UsuariosService {
  async getAll() {
    return await usuariosRepository.getAll();
  }

  async getById(id: string) {
    return await usuariosRepository.getById(id);
  }

  async create(dados: CriarUsuario) {
    return await usuariosRepository.create(dados);
  }

  async inativarUsuario(id: string) {
    return await usuariosRepository.inativarUsuario(id);
  }
}

export const usuariosService = new UsuariosService();