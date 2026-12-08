import { knex } from "../database/knex.js";
import type { Assinatura, CriarAssinatura } from "../types/assinatura.types.js";

class AssinaturasRepository {
  async getAll(): Promise<Assinatura[]> {
    return await knex("assinaturas").select("*");
  }

  async getById(id: string): Promise<Assinatura[]> {
    return await knex("assinaturas")
      .where({ id_assinatura: id })
      .select("*");
  }

  async getByCliente(id: string): Promise<Assinatura[]> {
    return await knex("assinaturas").where({ id_cliente: id }).select("*");
  }

  async create(dados: CriarAssinatura): Promise<Assinatura> {
    const [assinatura] = await knex("assinaturas")
      .insert(dados)
      .returning("*");

    if (!assinatura) throw new Error("O banco não retornou a assinatura cadastrada");
    return assinatura;
  }

  async atualizarStatus(id: string, status: Assinatura["status"]): Promise<boolean> {
    const quantidade = await knex("assinaturas")
      .where({ id_assinatura: id })
      .update({ status });

    return quantidade > 0;
  }
}

export const assinaturasRepository = new AssinaturasRepository();