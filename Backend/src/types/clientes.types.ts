export interface Cliente {
  id_cliente: string;
  nome: string;
  telefone: string;
  email: string | null;
  data_nascimento: string | null;
  observacoes: string | null;
  criado_em: string;
  ativo: boolean;
}

export interface CriarCliente {
  nome: string;
  telefone: string;
  email?: string | null;
  data_nascimento?: string | null;
  observacoes?: string | null;
}