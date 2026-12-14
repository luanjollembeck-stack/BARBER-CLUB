
import { knex } from "../database/knex.js";

import type {
  Agendamento,
  CriarAgendamento,
} from "../types/agendamento.types.js";

class AgendamentosRepository {
  async getAll(): Promise<Agendamento[]> {
    return await knex("agendamentos").select("*");
  }

  async getById(id: string): Promise<Agendamento[]> {
    return await knex("agendamentos").where({ id_agendamento: id }).select("*");
  }

  async getByCliente(id: string): Promise<Agendamento[]> {
    return await knex("agendamentos")
      .where({ id_cliente: id })
      .select("*");
  }

  async getByFuncionario(id: string) {
    return await knex("agendamentos")
      .where({ id_funcionario: id })
      .select("*");
  }

  async getDashboardByData(data: string) {
    return await knex("agendamentos as a")
      .leftJoin("clientes as c", "c.id_cliente", "a.id_cliente")
      .leftJoin(
        "agendamento_servicos as ags",
        "ags.id_agendamento",
        "a.id_agendamento"
      )
      .leftJoin("servicos as s", "s.id_servico", "ags.id_servico")
      .where("a.data_agendamento", data)
      .select(
        "a.id_agendamento",
        "c.nome as cliente",
        "a.data_agendamento",
        "a.hora_inicio",
        "a.status"
      )
      .select(
        knex.raw(`
          COALESCE(
            json_agg(s.nome) FILTER (WHERE s.nome IS NOT NULL),
            '[]'
          ) as servicos
        `)
      )
      .groupBy(
        "a.id_agendamento",
        "c.nome",
        "a.data_agendamento",
        "a.hora_inicio",
        "a.status"
      )
      .orderBy("a.hora_inicio", "asc");
  }

  async create(dados: CriarAgendamento): Promise<Agendamento> {
    const [agendamento] = await knex("agendamentos")
      .insert(dados)
      .returning("*");

    if (!agendamento) {
      throw new Error("O banco não retornou o agendamento cadastrado");
    }

    return agendamento;
  }

  async atualizarStatus(
    id: string,
    status: Agendamento["status"]
  ): Promise<boolean> {
    const quantidade = await knex("agendamentos")
      .where({ id_agendamento: id })
      .update({ status });

    return quantidade > 0;
  }
}

export const agendamentosRepository = new AgendamentosRepository();
