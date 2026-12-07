export type TipoCategoriaFinanceira = "entrada" | "saida";

export interface CategoriaFinanceira {
  id_categoria: string;
  nome: string;
  tipo: TipoCategoriaFinanceira;
  descricao: string | null;
  ativo: boolean;
}

export interface CriarCategoriaFinanceira {
  nome: string;
  tipo: TipoCategoriaFinanceira;
  descricao?: string | null;
}