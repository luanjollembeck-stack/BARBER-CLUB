
import { agendamentosRepository } from "../repository/agendamento.repository.js";

import type {
  CriarAgendamento,
  StatusAgendamento,
} from "../types/agendamento.types.js";

class AgendamentosService {
  async getAll() {
    return await agendamentosRepository.getAll();
  }

  async getById(id: string) {
    return await agendamentosRepository.getById(id);
  }

  async getByCliente(id: string) {
    return await agendamentosRepository.getByCliente(id);
  }

  async getByFuncionario(id: string) {
    return await agendamentosRepository.getByFuncionario(id);
  }

  async getDashboardByData(data: string) {
    return await agendamentosRepository.getDashboardByData(data);
  }

  async create(dados: CriarAgendamento) {
    if (!dados.id_usuario) {
      throw new Error("Usuário não identificado.");
    }

    if (!dados.servicos?.length) {
      throw new Error("Selecione pelo menos um serviço.");
    }

    if (!dados.data_agendamento || !dados.hora_inicio) {
      throw new Error("Informe a data e o horário.");
    }

    const id_cliente =
      await agendamentosRepository.getClienteIdByUsuario(
        dados.id_usuario
      );

    if (!id_cliente) {
      throw new Error("Não foi encontrado um cliente para este usuário.");
    }

    const idsUnicos = [...new Set(dados.servicos)];

    const servicos =
      await agendamentosRepository.getServicosByIds(idsUnicos);

    if (servicos.length !== idsUnicos.length) {
      throw new Error("Um ou mais serviços não foram encontrados ou estão inativos.");
    }

    const duracaoTotal = servicos.reduce(
      (total, servico) => total + Number(servico.duracao_minutos),
      0
    );

    const partesHorario = dados.hora_inicio.split(":");

    const hora = Number(partesHorario[0]);
    const minuto = Number(partesHorario[1]);

    if (
      partesHorario.length < 2 ||
      !Number.isInteger(hora) ||
      !Number.isInteger(minuto) ||
      hora < 0 ||
      hora > 23 ||
      minuto < 0 ||
      minuto > 59
    ) {
      throw new Error("Horário inválido.");
    }

    const minutosInicio = hora * 60 + minuto;
    const minutosFim = minutosInicio + duracaoTotal;

    if (minutosFim > 24 * 60) {
      throw new Error("O horário final ultrapassa o limite do dia.");
    }

    const horaFim =
      `${String(Math.floor(minutosFim / 60)).padStart(2, "0")}:` +
      `${String(minutosFim % 60).padStart(2, "0")}:00`;

    const itens = servicos.map((servico) => ({
      id_servico: servico.id_servico,
      preco_aplicado: Number(servico.preco),
      duracao_aplicada: Number(servico.duracao_minutos),
    }));

    return await agendamentosRepository.createCompleto(
      {
        id_cliente,
        id_funcionario: null,
        data_agendamento: dados.data_agendamento,
        hora_inicio: dados.hora_inicio,
        hora_fim: horaFim,
        observacoes: dados.observacoes ?? null,
      },
      itens
    );
  }

  async atualizarStatus(id: string, status: StatusAgendamento) {
    return await agendamentosRepository.atualizarStatus(id, status);
  }
}

export const agendamentosService = new AgendamentosService();
