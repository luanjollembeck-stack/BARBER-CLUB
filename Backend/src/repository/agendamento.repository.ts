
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

  // Busca os agendamentos de uma data específica
async getDashboardByData(data: string) {

  // Inicia a consulta na tabela "agendamentos"
  // O apelido "a" será utilizado para facilitar as referências às colunas
  return await knex("agendamentos as a")

    // Junta a tabela clientes com agendamentos
    // Relaciona o ID do cliente de ambas as tabelas
    // LEFT JOIN mantém o agendamento mesmo se não encontrar um cliente correspondente
    .leftJoin("clientes as c", "c.id_cliente", "a.id_cliente")

    // Junta a tabela agendamento_servicos
    // Essa tabela faz a ligação entre um agendamento e seus serviços
    .leftJoin(
      "agendamento_servicos as ags",
      "ags.id_agendamento",
      "a.id_agendamento"
    )

    // Junta a tabela servicos
    // Permite buscar o nome de cada serviço agendado
    .leftJoin("servicos as s", "s.id_servico", "ags.id_servico")

    // Filtra os resultados pela data recebida na função
    // Exemplo: "2026-12-14"
    .where("a.data_agendamento", data)

    // Seleciona as colunas que serão retornadas
    .select(
      "a.id_agendamento",       // ID do agendamento
      "c.nome as cliente",      // Nome do cliente, com o apelido "cliente"
      "a.data_agendamento",     // Data do agendamento
      "a.hora_inicio",          // Horário de início
      "a.status"                // Status: marcado, concluido ou cancelado
    )

    // Cria uma lista JSON com os nomes dos serviços
    .select(
      knex.raw(`
        COALESCE(
          json_agg(s.nome) FILTER (WHERE s.nome IS NOT NULL),
          '[]'
        ) as servicos
      `)
    )

    // Agrupa os resultados para evitar que um agendamento
    // apareça várias vezes quando possuir mais de um serviço
    .groupBy(
      "a.id_agendamento",
      "c.nome",
      "a.data_agendamento",
      "a.hora_inicio",
      "a.status"
    )

    // Organiza os agendamentos pelo horário de início,
    // mostrando primeiro os horários mais cedo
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
