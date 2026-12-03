export type CategoriaServico =
  | "cabelo"
  | "barba"
  | "pintura"
  | "sobrancelha"
  | "outro";

export interface Servico {
  id_servico: string;
  nome: string;
  categoria: CategoriaServico;
  descricao: string | null;
  preco: number;
  duracao_minutos: number;
  ativo: boolean;
  criado_em: string;
}

// Tipo utilizado para receber os dados da API
export type ServicoAPI = Omit<Servico, "preco"> & {
  preco: number | string;
};