import { knex } from "../database/knex.js";
import type { Pagamento, CriarPagamento } from "../types/pagamentos.types.js";

class PagamentosRepository {
  async getAll(): Promise<Pagamento[]> {
    return await knex("pagamentos").select("*");
  }

  async getById(id: string): Promise<Pagamento[]> {
    return await knex("pagamentos").where({ id_pagamento: id }).select("*");
  }

  async getByVenda(id: string): Promise<Pagamento[]> {
    return await knex("pagamentos").where({ id_venda: id }).select("*");
  }

  async create(dados: CriarPagamento): Promise<Pagamento> {
    const [pagamento] = await knex("pagamentos")
      .insert(dados)
      .returning("*");

    if (!pagamento) throw new Error("O banco não retornou o pagamento cadastrado");
    return pagamento;
  }

  async atualizarStatus(id: string, status: Pagamento["status"]): Promise<boolean> {
    const quantidade = await knex("pagamentos")
      .where({ id_pagamento: id })
      .update({ status });

    return quantidade > 0;
  }
}

export const pagamentosRepository = new PagamentosRepository();