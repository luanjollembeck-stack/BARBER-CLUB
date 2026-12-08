import { knex } from "../database/knex.js";
import type { Usuario, CriarUsuario } from "../types/usuarios.types.js";

class UsuariosRepository {
  async getAll(): Promise<Usuario[]> {
    return await knex("usuarios").where({ ativo: true }).select("*");
  }

  async getById(id: string): Promise<Usuario[]> {
    return await knex("usuarios").where({ id_usuario: id }).select("*");
  }

  async getByEmail(email: string): Promise<Usuario[]> {
    return await knex("usuarios").where({ email }).select("*");
  }

  async create(dados: CriarUsuario): Promise<Usuario> {
    const [usuario] = await knex("usuarios").insert(dados).returning("*");
    if (!usuario) throw new Error("O banco não retornou o usuário cadastrado");
    return usuario;
  }

  async inativarUsuario(id: string): Promise<boolean> {
    const quantidade = await knex("usuarios")
      .where({ id_usuario: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const usuariosRepository = new UsuariosRepository();