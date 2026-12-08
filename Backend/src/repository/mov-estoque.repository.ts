import { knex } from "../database/knex.js";
import type {
  MovimentacaoEstoque,
  CriarMovimentacaoEstoque
} from "../types/mov-estoque.js";

class MovimentacoesEstoqueRepository {
  async getAll(): Promise<MovimentacaoEstoque[]> {
    return await knex("movimentacoes_estoque").select("*");
  }

  async getById(id: string): Promise<MovimentacaoEstoque[]> {
    return await knex("movimentacoes_estoque")
      .where({ id_movimentacao: id })
      .select("*");
  }

  async getByProduto(id: string): Promise<MovimentacaoEstoque[]> {
    return await knex("movimentacoes_estoque")
      .where({ id_produto: id })
      .select("*");
  }

  async create(dados: CriarMovimentacaoEstoque): Promise<MovimentacaoEstoque> {
    const [movimentacao] = await knex("movimentacoes_estoque")
      .insert(dados)
      .returning("*");

    if (!movimentacao) throw new Error("O banco não retornou a movimentação cadastrada");
    return movimentacao;
  }
}

export const movimentacoesEstoqueRepository = new MovimentacoesEstoqueRepository();