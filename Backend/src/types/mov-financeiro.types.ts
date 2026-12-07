export type TipoMovimentacaoFinanceira = "entrada" | "saida";

export interface MovimentacaoFinanceira {
  id_movimentacao_financeira: string;
  id_categoria: string | null;
  id_funcionario: string | null;
  id_pagamento: string | null;
  descricao: string;
  tipo: TipoMovimentacaoFinanceira;
  valor: number;
  data_movimentacao: string;
  forma_pagamento: string | null;
  comprovante_url: string | null;
  observacoes: string | null;
}

export interface CriarMovimentacaoFinanceira {
  id_categoria?: string | null;
  id_funcionario?: string | null;
  id_pagamento?: string | null;
  descricao: string;
  tipo: TipoMovimentacaoFinanceira;
  valor: number;
  forma_pagamento?: string | null;
  comprovante_url?: string | null;
  observacoes?: string | null;
}