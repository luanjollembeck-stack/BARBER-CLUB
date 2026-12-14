
export type StatusAgendamento =
  | "marcado"
  | "concluido"
  | "cancelado";

export interface AgendamentoDashboard {
  id_agendamento: string;
  cliente: string;
  servicos: string[];
  data_agendamento: string;
  hora_inicio: string;
  status: StatusAgendamento;
}
