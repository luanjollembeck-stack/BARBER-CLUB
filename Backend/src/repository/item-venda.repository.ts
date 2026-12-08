import { knex } from "../database/knex.js";
import type { ItemVenda, CriarItemVenda } from "../types/item-venda.js";

class ItensVendaRepository {
  async getAll(): Promise<ItemVenda[]> {
    return await knex("itens_venda").select("*");
  }

  async getById(id: string): Promise<ItemVenda[]> {
    return await knex("itens_venda")
      .where({ id_item_venda: id })
      .select("*");
  }

  async getByVenda(id: string): Promise<ItemVenda[]> {
    return await knex("itens_venda").where({ id_venda: id }).select("*");
  }

  async create(dados: CriarItemVenda): Promise<ItemVenda> {
    const [item] = await knex("itens_venda").insert(dados).returning("*");
    if (!item) throw new Error("O banco não retornou o item cadastrado");
    return item;
  }

  async delete(id: string): Promise<boolean> {
    const quantidade = await knex("itens_venda")
      .where({ id_item_venda: id })
      .delete();

    return quantidade > 0;
  }
}

export const itensVendaRepository = new ItensVendaRepository();