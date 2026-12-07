export type StatusVenda =
  | "pendente"
  | "concluida"
  | "cancelada";

export interface Venda {
  id_venda: string;
  id_cliente: string | null;
  id_funcionario: string | null;
  id_agendamento: string | null;
  data_venda: string;
  valor_total: number;
  desconto: number;
  status: StatusVenda;
  observacoes: string | null;
}

export interface CriarVenda {
  id_cliente?: string | null;
  id_funcionario?: string | null;
  id_agendamento?: string | null;
  valor_total?: number;
  desconto?: number;
  observacoes?: string | null;
}