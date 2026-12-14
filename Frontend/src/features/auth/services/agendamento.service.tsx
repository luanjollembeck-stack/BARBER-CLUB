import axios from "axios";

import type {
  Servico,
  Barbeiro,
  CriarAgendamento,
  AgendamentoResponse,
} from "../types/agendamento.types";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

// Adiciona o token nas requisições autenticadas.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const agendamentoService = {
  async getServicos(): Promise<Servico[]> {
    const response = await api.get("/agendamentos/servicos");

    return response.data;
  },

  async getBarbeiros(): Promise<Barbeiro[]> {
    const response = await api.get("/agendamentos/barbeiros");

    return response.data;
  },

  async criar(
    dados: CriarAgendamento
  ): Promise<AgendamentoResponse> {
    const response = await api.post("/agendamentos", dados);

    return response.data;
  },
};