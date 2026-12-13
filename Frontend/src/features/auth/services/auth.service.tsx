import { api } from "../../../lib/api";
import type { LoginCredentials, RegisterCredentials, Session } from "../types/auth.types";

export async function login(credentials: LoginCredentials): Promise<Session> {
  const response = await api.post<Session>("/auth/login", credentials);

  return response.data;
}

export async function cadastro(dados: RegisterCredentials) {
  const response = await api.post("/auth/cadastro", dados);
  console.log(dados);

  return response.data;
}


