
import type { Servico } from "./servicos.types";

export type { Servico };

export interface Barbeiro {
  id_funcionario: string;
  email: string;
}

export interface CriarAgendamento {
  servicos: string[];
  id_funcionario: string;
  data_agendamento: string;
  hora_inicio: string;
  observacoes?: string;
}

export interface AgendamentoResponse {
  mensagem: string;
  agendamento: {
    id_agendamento: string;
    id_cliente: string;
    id_funcionario: string;
    data_agendamento: string;
    hora_inicio: string;
    hora_fim: string;
    status: string;
  };
}
