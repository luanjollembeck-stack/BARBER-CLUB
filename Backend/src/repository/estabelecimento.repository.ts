import { knex } from "../database/knex.js";
import type {
  Estabelecimento,
  CriarEstabelecimento
} from "../types/estabelecimento,types.js";

class EstabelecimentoRepository {
  async getAll(): Promise<Estabelecimento[]> {
    return await knex("estabelecimento").select("*");
  }

  async getById(id: string): Promise<Estabelecimento[]> {
    return await knex("estabelecimento")
      .where({ id_estabelecimento: id })
      .select("*");
  }

  async create(dados: CriarEstabelecimento): Promise<Estabelecimento> {
    const [estabelecimento] = await knex("estabelecimento")
      .insert(dados)
      .returning("*");

    if (!estabelecimento) throw new Error("O banco não retornou o estabelecimento cadastrado");
    return estabelecimento;
  }

  async update(id: string, dados: Partial<CriarEstabelecimento>): Promise<boolean> {
    const quantidade = await knex("estabelecimento")
      .where({ id_estabelecimento: id })
      .update(dados);

    return quantidade > 0;
  }
}

export const estabelecimentoRepository = new EstabelecimentoRepository();