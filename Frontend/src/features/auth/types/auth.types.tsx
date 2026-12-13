export interface LoginCredentials {
  email: string;
  senha: string;
}

export interface Session {
  nome: string;
  email: string;
  id_cargo: string;
  token: string;
}

export interface RegisterCredentials {
    nome: string;
    telefone: string;
    email: string;
    senha: string;
    tipoUsuario: "cliente" | "barbeiro";
}