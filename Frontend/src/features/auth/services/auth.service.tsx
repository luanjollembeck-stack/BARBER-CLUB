import { api } from "../../../lib/api";
import type { LoginCredentials, RegisterCredentials, LoginResponse, Session } from "../types/auth.types";


export async function login(
  dados: LoginCredentials
): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>("/auth/login", dados);

  return response.data;
}

export async function cadastro(dados: RegisterCredentials) {
  const response = await api.post("/auth/cadastro", dados);
  console.log(dados);

  return response.data;
}




