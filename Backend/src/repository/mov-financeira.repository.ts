import { knex } from "../database/knex.js";
import type {
  MovimentacaoFinanceira,
  CriarMovimentacaoFinanceira
} from "../types/mov-financeiro.types.js";

class MovimentacoesFinanceirasRepository {
  async getAll(): Promise<MovimentacaoFinanceira[]> {
    return await knex("movimentacoes_financeiras").select("*");
  }

  async getById(id: string): Promise<MovimentacaoFinanceira[]> {
    return await knex("movimentacoes_financeiras")
      .where({ id_movimentacao_financeira: id })
      .select("*");
  }

  async getByCategoria(id: string): Promise<MovimentacaoFinanceira[]> {
    return await knex("movimentacoes_financeiras")
      .where({ id_categoria: id })
      .select("*");
  }

  async create(dados: CriarMovimentacaoFinanceira): Promise<MovimentacaoFinanceira> {
    const [movimentacao] = await knex("movimentacoes_financeiras")
      .insert(dados)
      .returning("*");

    if (!movimentacao) throw new Error("O banco não retornou a movimentação cadastrada");
    return movimentacao;
  }
}

export const movimentacoesFinanceirasRepository = new MovimentacoesFinanceirasRepository();