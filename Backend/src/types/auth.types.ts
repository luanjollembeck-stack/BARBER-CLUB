export interface LoginUsuario {
  email: string;
  senha: string;
}

export interface CadastroUsuario {
  email: string;
  senha: string;
  nivel_acesso: "administrador" | "recepcao" | "barbeiro" | "cliente";
  id_cliente?: string;
  id_funcionario?: string;
}

export interface AuthPayload {
  id_usuario: string;
  email: string;
  nivel_acesso: string;
}