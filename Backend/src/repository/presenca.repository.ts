import { knex } from "../database/knex.js";
import type { Presenca, CriarPresenca } from "../types/presenca.types.js";

class PresencasRepository {
  async getAll(): Promise<Presenca[]> {
    return await knex("presencas").select("*");
  }

  async getById(id: string): Promise<Presenca[]> {
    return await knex("presencas").where({ id_presenca: id }).select("*");
  }

  async getByFuncionario(id: string): Promise<Presenca[]> {
    return await knex("presencas").where({ id_funcionario: id }).select("*");
  }

  async create(dados: CriarPresenca): Promise<Presenca> {
    const [presenca] = await knex("presencas").insert(dados).returning("*");
    if (!presenca) throw new Error("O banco não retornou a presença cadastrada");
    return presenca;
  }

  async registrarSaida(id: string): Promise<boolean> {
    const quantidade = await knex("presencas")
      .where({ id_presenca: id })
      .whereNull("saida")
      .update({ saida: knex.fn.now() });

    return quantidade > 0;
  }
}

export const presencasRepository = new PresencasRepository();