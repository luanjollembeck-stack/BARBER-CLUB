import { knex } from "../database/knex.js";
import type { Avaliacao, CriarAvaliacao } from "../types/avaliacao.types.js";

class AvaliacoesRepository {
  async getAll(): Promise<Avaliacao[]> {
    return await knex("avaliacoes").select("*");
  }

  async getById(id: string): Promise<Avaliacao[]> {
    return await knex("avaliacoes").where({ id_avaliacao: id }).select("*");
  }

  async getByAgendamento(id: string): Promise<Avaliacao[]> {
    return await knex("avaliacoes")
      .where({ id_agendamento: id })
      .select("*");
  }

  async getByCliente(id: string) {
    return await knex("agendamentos")
      .where({ id_cliente: id })
      .select("*");
  }

  async getByFuncionario(id: string) {
    return await knex("agendamentos")
      .where({ id_funcionario: id })
      .select("*");
  }

  async create(dados: CriarAvaliacao): Promise<Avaliacao> {
    const [avaliacao] = await knex("avaliacoes").insert(dados).returning("*");
    if (!avaliacao) throw new Error("O banco não retornou a avaliação cadastrada");
    return avaliacao;
  }

  async delete(id: string): Promise<boolean> {
    const quantidade = await knex("avaliacoes")
      .where({ id_avaliacao: id })
      .delete();

    return quantidade > 0;
  }
}

export const avaliacoesRepository = new AvaliacoesRepository();