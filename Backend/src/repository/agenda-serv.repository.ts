import { knex } from "../database/knex.js";
import type { AgendamentoServico, CriarAgendamentoServico } from "../types/agenda-serv.types.js";

class AgendamentoServicosRepository {
  async getAll(): Promise<AgendamentoServico[]> {
    return await knex("agendamento_servicos").select("*");
  }

  async getById(id: string): Promise<AgendamentoServico[]> {
    return await knex("agendamento_servicos")
      .where({ id_agendamento_servico: id })
      .select("*");
  }

  async getByAgendamento(id: string): Promise<AgendamentoServico[]> {
    return await knex("agendamento_servicos")
      .where({ id_agendamento: id })
      .select("*");
  }

  async create(dados: CriarAgendamentoServico): Promise<AgendamentoServico> {
    const [servico] = await knex("agendamento_servicos")
      .insert(dados)
      .returning("*");

    if (!servico) throw new Error("O banco não retornou o serviço do agendamento");
    return servico;
  }

  async delete(id: string): Promise<boolean> {
    const quantidade = await knex("agendamento_servicos")
      .where({ id_agendamento_servico: id })
      .delete();

    return quantidade > 0;
  }
}

export const agendamentoServicosRepository = new AgendamentoServicosRepository();