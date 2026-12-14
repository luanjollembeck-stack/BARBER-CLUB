import { api } from "../../../lib/api";
import type { Plano } from "../types/planos.types";

class PlanosService {
  async getAll(): Promise<Plano[]> {
    const response = await api.get<Plano[]>("/planos");

    return response.data;
  }

  async getById(id: string): Promise<Plano> {
    const response = await api.get<Plano>(`/planos/${id}`);

    return response.data;
  }
}

export const planosService = new PlanosService();