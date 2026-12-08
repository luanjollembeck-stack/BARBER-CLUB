import { knex } from "../database/knex.js";
import type {
  FormaPagamento,
  CriarFormaPagamento
} from "../types/form-paga.types.js";

class FormasPagamentoRepository {
  async getAll(): Promise<FormaPagamento[]> {
    return await knex("formas_pagamento").where({ ativo: true }).select("*");
  }

  async getById(id: string): Promise<FormaPagamento[]> {
    return await knex("formas_pagamento")
      .where({ id_forma_pagamento: id })
      .select("*");
  }

  async create(dados: CriarFormaPagamento): Promise<FormaPagamento> {
    const [forma] = await knex("formas_pagamento")
      .insert(dados)
      .returning("*");

    if (!forma) throw new Error("O banco não retornou a forma de pagamento cadastrada");
    return forma;
  }

  async inativarFormaPagamento(id: string): Promise<boolean> {
    const quantidade = await knex("formas_pagamento")
      .where({ id_forma_pagamento: id })
      .update({ ativo: false });

    return quantidade > 0;
  }
}

export const formasPagamentoRepository = new FormasPagamentoRepository();