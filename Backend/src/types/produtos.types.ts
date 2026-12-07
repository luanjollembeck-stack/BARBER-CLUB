export type TipoProduto = "venda" | "consumivel" | "ambos";

export interface Produto {
  id_produto: string;
  nome: string;
  descricao: string | null;
  categoria: string | null;
  tipo: TipoProduto;
  preco_venda: number;
  custo: number;
  estoque: number;
  estoque_minimo: number;
  unidade: string;
  imagem_url: string | null;
  ativo: boolean;
  criado_em: string;
}

export interface CriarProduto {
  nome: string;
  descricao?: string | null;
  categoria?: string | null;
  tipo?: TipoProduto;
  preco_venda: number;
  custo?: number;
  estoque?: number;
  estoque_minimo?: number;
  unidade?: string;
  imagem_url?: string | null;
}