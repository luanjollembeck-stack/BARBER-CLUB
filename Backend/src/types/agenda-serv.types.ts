export interface AgendamentoServico {
  id_agendamento_servico: string;
  id_agendamento: string;
  id_servico: string;
  preco_aplicado: number;
}

export interface CriarAgendamentoServico {
  id_agendamento: string;
  id_servico: string;
  preco_aplicado: number;
}