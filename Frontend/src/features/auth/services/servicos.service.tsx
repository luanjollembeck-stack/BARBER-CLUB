import { api } from "../../../lib/api";
import type { Servico } from "../types/servicos.types";

export async function getServicos(): Promise<Servico[]> {
  const response = await api.get<Servico[]>("/servicos");

  return response.data.map((servico) => ({
    ...servico,
    preco: Number(servico.preco),
  }));
}