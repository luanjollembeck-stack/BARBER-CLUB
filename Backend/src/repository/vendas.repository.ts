import { knex } from "../database/knex.js";
import type { Venda, CriarVenda } from "../types/venda.types.js";

class VendasRepository {
  async getAll(): Promise<Venda[]> {
    return await knex("vendas").select("*");
  }

  async getById(id: string): Promise<Venda[]> {
    return await knex("vendas").where({ id_venda: id }).select("*");
  }

  async getByCliente(id: string): Promise<Venda[]> {
    return await knex("vendas").where({ id_cliente: id }).select("*");
  }

  async getByFuncionario(id: string) {
    return await knex("agendamentos")
      .where({ id_funcionario: id })
      .select("*");
  }

  async create(dados: CriarVenda): Promise<Venda> {
    const [venda] = await knex("vendas").insert(dados).returning("*");
    if (!venda) throw new Error("O banco não retornou a venda cadastrada");
    return venda;
  }

  async atualizarStatus(id: string, status: Venda["status"]): Promise<boolean> {
    const quantidade = await knex("vendas")
      .where({ id_venda: id })
      .update({ status });

    return quantidade > 0;
  }
}

export const vendasRepository = new VendasRepository();