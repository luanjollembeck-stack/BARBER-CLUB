
import type { Servico } from "./servicos.types";

export type { Servico };

export interface Barbeiro {
  id_funcionario: string;
  email: string;
}

export interface CriarAgendamento {
  servicos: string[];
  data_agendamento: string;
  hora_inicio: string;
  observacoes?: string | null;
}

export interface AgendamentoResponse {
  mensagem: string;
  agendamento: {
    id_agendamento: string;
    id_cliente: string;
    id_funcionario: string | null;
    data_agendamento: string;
    hora_inicio: string;
    hora_fim: string;
    status: "marcado" | "concluido" | "cancelado";
  };
}
