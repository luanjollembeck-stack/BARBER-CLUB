export type StatusAgendamento =
  | "pendente"
  | "confirmado"
  | "em_andamento"
  | "concluido"
  | "cancelado"
  | "faltou";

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
  id_cliente: string;
  id_funcionario?: string | null;
  data_agendamento: string;
  hora_inicio: string;
  hora_fim: string;
  observacoes?: string | null;
}