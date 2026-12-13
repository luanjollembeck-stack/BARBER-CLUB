export interface LoginUsuario {
  email: string;
  senha: string;
}

export interface CadastroUsuario {
  email: string;
  senha: string;
  tipoUsuario: "administrador" | "recepcao" | "barbeiro" | "cliente";
  id_cliente?: string;
  id_funcionario?: string;
}

export interface AuthPayload {
  id_usuario: string;
  email: string;
  nivel_acesso: string;
}