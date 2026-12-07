export type NivelAcesso =
  | "administrador"
  | "recepcao"
  | "barbeiro"
  | "cliente";

export interface Usuario {
  id_usuario: string;
  id_cliente: string | null;
  id_funcionario: string | null;
  email: string;
  senha_hash: string;
  nivel_acesso: NivelAcesso;
  ativo: boolean;
  criado_em: string;
}

export interface CriarUsuario {
  id_cliente?: string | null;
  id_funcionario?: string | null;
  email: string;
  senha: string;
  nivel_acesso: NivelAcesso;
}