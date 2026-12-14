
export type StatusAgendamento =
  | "marcado"
  | "concluido"
  | "cancelado";

export interface Agendamento {
  id_agendamento: string;
  id_cliente: string;
  id_funcionario: string | null;
  data_agendamento: string;
  hora_inicio: string;
  hora_fim: string;
  status: StatusAgendamento;
  observacoes: string | null;
  criado_em: string;
}

export interface CriarAgendamento {
  id_usuario: string;
  servicos: string[];
  data_agendamento: string;
  hora_inicio: string;
  observacoes?: string | null;
}

export interface DadosAgendamentoRepository {
  id_cliente: string;
  id_funcionario: string | null;
  data_agendamento: string;
  hora_inicio: string;
  hora_fim: string;
  observacoes?: string | null;
}

export interface DadosServicoAgendamento {
  id_servico: string;
  preco_aplicado: number;
  duracao_aplicada: number;
}
