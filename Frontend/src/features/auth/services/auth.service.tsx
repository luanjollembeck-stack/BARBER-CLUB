import { api } from "../../../lib/api";
import type { LoginCredentials, RegisterCredentials, Session } from "../types/auth.types";

export async function login(credentials: LoginCredentials): Promise<Session> {
  const response = await api.post<Session>("/auth/login", credentials);

  return response.data;
}

export async function register(dados: RegisterCredentials){
  console.log('cai')
  const response = await api.post("/auth/cadastro", dados);

  return response.data;
}

