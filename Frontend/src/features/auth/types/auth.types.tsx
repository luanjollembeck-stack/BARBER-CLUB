export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface Session {
  id_usuario: string;
  nome: string;
  email: string;
  nivel_acesso: "cliente" | "barbeiro";
  token: string;
}

export interface RegisterCredentials {
  nome: string;
  telefone: string;
  email: string;
  senha: string;
  tipoUsuario: "cliente" | "barbeiro";
}

export interface Session {
  id_usuario: string;
  email: string;
  nivel_acesso: "cliente" | "barbeiro";
  token: string;
}

export interface LoginResponse {
  token: string;
  usuario: {
    id_usuario: string;
    nome: string;
    email: string;
    nivel_acesso: "cliente" | "barbeiro";
  };
}