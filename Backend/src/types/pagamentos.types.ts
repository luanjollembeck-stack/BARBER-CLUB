export type StatusPagamento =
  | "pendente"
  | "confirmado"
  | "estornado";

export interface Pagamento {
  id_pagamento: string;
  id_venda: string;
  id_forma_pagamento: string;
  valor: number;
  data_pagamento: string;
  status: StatusPagamento;
  observacao: string | null;
}

export interface CriarPagamento {
  id_venda: string;
  id_forma_pagamento: string;
  valor: number;
  observacao?: string | null;
}