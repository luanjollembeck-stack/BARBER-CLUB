export type StatusAssinatura =
  | "ativa"
  | "pendente"
  | "cancelada"
  | "expirada";

export interface Assinatura {
  id_assinatura: string;
  id_cliente: string;
  id_plano: string;
  data_inicio: string;
  data_fim: string | null;
  status: StatusAssinatura;
  renovacao_automatica: boolean;
  criado_em: string;
}

export interface CriarAssinatura {
  id_cliente: string;
  id_plano: string;
  data_inicio: string;
  data_fim?: string | null;
  renovacao_automatica?: boolean;
}