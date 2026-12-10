import { knex } from "../database/knex.js";
import type { Agendamento, CriarAgendamento } from "../types/agendamento.types.js";

class AgendamentosRepository {
  async getAll(): Promise<Agendamento[]> {
    return await knex("agendamentos").select("*");
  }

  async getById(id: string): Promise<Agendamento[]> {
    return await knex("agendamentos")
      .where({ id_agendamento: id })
      .select("*");
  }

  async getByCliente(id: string): Promise<Agendamento[]> {
    return await knex("agendamentos").where({ id_cliente: id }).select("*");
  }

  async getByFuncionario(id: string) {
    return await knex("agendamentos").where({ id_funcionario: id }).select("*");
  }

  async create(dados: CriarAgendamento): Promise<Agendamento> {
    const [agendamento] = await knex("agendamentos")
      .insert(dados)
      .returning("*");

    if (!agendamento) throw new Error("O banco não retornou o agendamento cadastrado");
    return agendamento;
  }

  async atualizarStatus(id: string, status: Agendamento["status"]): Promise<boolean> {
    const quantidade = await knex("agendamentos")
      .where({ id_agendamento: id })
      .update({ status });

    return quantidade > 0;
  }
}

export const agendamentosRepository = new AgendamentosRepository();