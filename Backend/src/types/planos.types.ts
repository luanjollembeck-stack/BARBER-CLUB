export type PeriodoPlano =
  | "mensal"
  | "trimestral"
  | "anual";

export interface Plano {
  id_plano: string;
  nome: string;
  periodo: PeriodoPlano;
  preco: number;
  descricao: string | null;
  quantidade_servicos: number | null;
  desconto_produtos: number;
  beneficios: string | null;
  ativo: boolean;
}

export interface CriarPlano {
  nome: string;
  periodo: PeriodoPlano;
  preco: number;
  descricao?: string | null;
  quantidade_servicos?: number | null;
  desconto_produtos?: number;
  beneficios?: string | null;
}