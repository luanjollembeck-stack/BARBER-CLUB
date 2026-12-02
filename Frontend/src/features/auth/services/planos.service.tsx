import { api } from "../../../lib/api";
import type { Plano, PlanoAPI } from "../types/planos.types";

export async function getPlanos(): Promise<Plano[]> {
  const response = await api.get<PlanoAPI[]>("/planos");

  return response.data.map((plano) => ({
    ...plano,
    preco: Number(plano.preco),
  }));
}