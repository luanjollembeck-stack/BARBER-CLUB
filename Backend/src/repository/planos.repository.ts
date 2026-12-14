import { knex } from "../database/knex.js";
import type { Plano, CriarPlano } from "../types/planos.types.js";

class PlanosRepository {
  async getAll(): Promise<Plano[]> {
    return await knex("planos")
      .where({ ativo: true })
      .orderBy("preco", "asc")
      .select("*");
  }

  async getById(id: string): Promise<Plano | undefined> {
    return await knex("planos")
      .where({ id_plano: id, ativo: true })
      .first();
  }

  async create(dados: CriarPlano): Promise<Plano> {
    const [plano] = await knex("planos")
      .insert(dados)
      .returning("*");

    if (!plano) {
      throw new Error("O banco não retornou o plano cadastrado");
    }

    return plano;
  }

  async inativarPlano(id: string): Promise<boolean> {
    const quantidade = await knex("planos")
      .where({ id_plano: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const planosRepository = new PlanosRepository();