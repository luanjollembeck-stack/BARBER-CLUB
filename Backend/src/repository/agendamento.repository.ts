
import { knex } from "../database/knex.js";

import type {
  Agendamento,
  DadosAgendamentoRepository,
  DadosServicoAgendamento,
} from "../types/agendamento.types.js";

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

  async getClienteIdByUsuario(id_usuario: string): Promise<string | null> {
    const usuario = await knex("usuarios")
      .where({ id_usuario })
      .first("id_cliente");

    return usuario?.id_cliente ?? null;
  }
  async getServicosByIds(ids: string[]) {
    return await knex("servicos")
      .whereIn("id_servico", ids)
      .andWhere("ativo", true)
      .select(
        "id_servico",
        "preco",
        "duracao_minutos"
      );
  }

  async createCompleto(
    dados: DadosAgendamentoRepository,
    servicos: DadosServicoAgendamento[]
  ): Promise<Agendamento> {
    return await knex.transaction(async (trx) => {
      const [agendamento] = await trx("agendamentos")
        .insert({
          id_cliente: dados.id_cliente,
          id_funcionario: dados.id_funcionario,
          data_agendamento: dados.data_agendamento,
          hora_inicio: dados.hora_inicio,
          hora_fim: dados.hora_fim,
          status: "marcado",
          observacoes: dados.observacoes ?? null,
        })
        .returning("*");

      if (!agendamento) {
        throw new Error("Não foi possível criar o agendamento.");
      }

      await trx("agendamento_servicos").insert(
        servicos.map((servico) => ({
          id_agendamento: agendamento.id_agendamento,
          id_servico: servico.id_servico,
          preco_aplicado: servico.preco_aplicado,
          duracao_aplicada: servico.duracao_aplicada,
        }))
      );

      return agendamento;
    });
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
