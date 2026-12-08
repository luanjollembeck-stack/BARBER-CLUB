import { knex } from "../database/knex.js";
import type { Marketing, CriarMarketing } from "../types/marketing.types.js";

class MarketingRepository {
  async getAll(): Promise<Marketing[]> {
    return await knex("marketing").where({ ativo: true }).select("*");
  }

  async getById(id: string): Promise<Marketing[]> {
    return await knex("marketing").where({ id_marketing: id }).select("*");
  }

  async getDestaques(): Promise<Marketing[]> {
    return await knex("marketing")
      .where({ ativo: true, destaque: true })
      .select("*");
  }

  async create(dados: CriarMarketing): Promise<Marketing> {
    const [marketing] = await knex("marketing").insert(dados).returning("*");
    if (!marketing) throw new Error("O banco não retornou o conteúdo cadastrado");
    return marketing;
  }

  async inativarMarketing(id: string): Promise<boolean> {
    const quantidade = await knex("marketing")
      .where({ id_marketing: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const marketingRepository = new MarketingRepository();