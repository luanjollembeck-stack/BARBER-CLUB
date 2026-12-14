
import axios from "axios";

import { readSession } from "../storage/auth.storage";

import type {
  Servico,
  CriarAgendamento,
  AgendamentoResponse,
} from "../types/agendamento.types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

// Envia o token da sessão automaticamente
api.interceptors.request.use((config) => {
  const session = readSession();

  if (session?.token) {
    config.headers.Authorization = `Bearer ${session.token}`;
  }

  return config;
});

export const agendamentoService = {
  async getServicos(): Promise<Servico[]> {
    const response = await api.get<Servico[]>("/agendamentos/servicos");

    return response.data;
  },

  async criar(
    dados: CriarAgendamento
  ): Promise<AgendamentoResponse> {
    const response = await api.post<AgendamentoResponse>(
      "/agendamentos",
      {
        servicos: dados.servicos,
        id_funcionario: null,
        data_agendamento: dados.data_agendamento,
        hora_inicio: dados.hora_inicio,
        observacoes: dados.observacoes ?? null,
      }
    );

    return response.data;
  },
};
