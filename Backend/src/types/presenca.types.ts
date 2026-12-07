export interface Presenca {
  id_presenca: string;
  id_funcionario: string;
  entrada: string;
  saida: string | null;
  observacao: string | null;
}

export interface CriarPresenca {
  id_funcionario: string;
  observacao?: string | null;
}