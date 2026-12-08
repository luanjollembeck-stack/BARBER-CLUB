import { knex } from "../database/knex.js";
import type { Comodidade, CriarComodidade } from "../types/comodidade.types.js";

class ComodidadesRepository {
  async getAll(): Promise<Comodidade[]> {
    return await knex("comodidades").select("*");
  }

  async getDisponiveis(): Promise<Comodidade[]> {
    return await knex("comodidades")
      .where({ disponivel: true })
      .select("*");
  }

  async getById(id: string): Promise<Comodidade[]> {
    return await knex("comodidades")
      .where({ id_comodidade: id })
      .select("*");
  }

  async create(dados: CriarComodidade): Promise<Comodidade> {
    const [comodidade] = await knex("comodidades")
      .insert(dados)
      .returning("*");

    if (!comodidade) throw new Error("O banco não retornou a comodidade cadastrada");
    return comodidade;
  }

  async atualizarDisponibilidade(id: string, disponivel: boolean): Promise<boolean> {
    const quantidade = await knex("comodidades")
      .where({ id_comodidade: id })
      .update({ disponivel });

    return quantidade > 0;
  }
}

export const comodidadesRepository = new ComodidadesRepository();