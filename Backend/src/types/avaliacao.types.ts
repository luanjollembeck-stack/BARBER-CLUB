export interface Avaliacao {
  id_avaliacao: string;
  id_agendamento: string;
  id_cliente: string;
  id_funcionario: string | null;
  nota_barbeiro: number | null;
  comentario_barbeiro: string | null;
  nota_estabelecimento: number | null;
  comentario_estabelecimento: string | null;
  criado_em: string;
}

export interface CriarAvaliacao {
  id_agendamento: string;
  id_cliente: string;
  id_funcionario?: string | null;
  nota_barbeiro?: number | null;
  comentario_barbeiro?: string | null;
  nota_estabelecimento?: number | null;
  comentario_estabelecimento?: string | null;
}