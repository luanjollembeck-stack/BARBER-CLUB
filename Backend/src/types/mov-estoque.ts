export type TipoMovimentacaoEstoque =
  | "entrada"
  | "saida_venda"
  | "consumo"
  | "perda"
  | "ajuste"
  | "reserva"
  | "cancelamento_reserva";

export interface MovimentacaoEstoque {
  id_movimentacao: string;
  id_produto: string;
  id_funcionario: string | null;
  id_venda: string | null;
  tipo: TipoMovimentacaoEstoque;
  quantidade: number;
  data_movimentacao: string;
  motivo: string | null;
}

export interface CriarMovimentacaoEstoque {
  id_produto: string;
  id_funcionario?: string | null;
  id_venda?: string | null;
  tipo: TipoMovimentacaoEstoque;
  quantidade: number;
  motivo?: string | null;
}