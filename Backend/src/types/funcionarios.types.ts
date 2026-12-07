export interface Funcionario {
  id_funcionario: string;
  nome: string;
  telefone: string | null;
  email: string | null;
  cargo: string;
  especialidade: string | null;
  salario: number | null;
  data_contratacao: string | null;
  ativo: boolean;
  criado_em: string;
}

export interface CriarFuncionario {
  nome: string;
  telefone?: string | null;
  email?: string | null;
  cargo: string;
  especialidade?: string | null;
  salario?: number | null;
  data_contratacao?: string | null;
}