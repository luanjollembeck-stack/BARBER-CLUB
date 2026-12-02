export type PeriodoPlano = "mensal" | "trimestral" | "anual";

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

// Formato que pode chegar do PostgreSQL.
// O campo NUMERIC pode ser retornado como string.
export type PlanoAPI = Omit<Plano, "preco"> & {
  preco: number | string;
};