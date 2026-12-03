import { api } from "../../../lib/api";
import type { Servico, ServicoAPI } from "../types/servicos.types";

export async function getServicos(): Promise<Servico[]> {
  const response = await api.get<ServicoAPI[]>("/servicos");

  return response.data.map((servico) => ({
    ...servico,
    preco: Number(servico.preco),
  }));
}