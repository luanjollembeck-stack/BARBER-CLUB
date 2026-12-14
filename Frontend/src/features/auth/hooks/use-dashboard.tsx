
import { useEffect, useMemo, useState } from "react";

import { dashboardService } from "../services/dashboard.service";

import type {
  AgendamentoDashboard,
  StatusAgendamento,
} from "../types/dashboard.types";

export function useDashboard() {
  const [agendamentos, setAgendamentos] = useState<
    AgendamentoDashboard[]
  >([]);

  const [dataSelecionada, setDataSelecionada] = useState(() => {
    const hoje = new Date();

    const ano = hoje.getFullYear();
    const mes = String(hoje.getMonth() + 1).padStart(2, "0");
    const dia = String(hoje.getDate()).padStart(2, "0");

    return `${ano}-${mes}-${dia}`;
  });

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  async function carregarAgendamentos() {
    try {
      setCarregando(true);
      setErro("");

      const dados = await dashboardService.getAgendamentos();

      setAgendamentos(dados);
    } catch {
      setErro("Não foi possível carregar os agendamentos.");
    } finally {
      setCarregando(false);
    }
  }

  async function atualizarStatus(
    id: string,
    status: StatusAgendamento
  ) {
    try {
      const atualizado = await dashboardService.atualizarStatus(
        id,
        status
      );

      if (!atualizado) {
        setErro("Agendamento não encontrado.");
        return;
      }

      setAgendamentos((anteriores) =>
        anteriores.map((agendamento) =>
          agendamento.id_agendamento === id
            ? { ...agendamento, status }
            : agendamento
        )
      );
    } catch {
      setErro("Não foi possível atualizar o status.");
    }
  }

  const agendamentosDoDia = useMemo(() => {
    return agendamentos
      .filter(
        (agendamento) =>
          agendamento.data_agendamento === dataSelecionada
      )
      .sort((a, b) =>
        a.hora_inicio.localeCompare(b.hora_inicio)
      );
  }, [agendamentos, dataSelecionada]);

  const totalAgendamentos = agendamentosDoDia.filter(
    (agendamento) => agendamento.status !== "cancelado"
  ).length;

  const marcados = agendamentosDoDia.filter(
    (agendamento) => agendamento.status === "marcado"
  ).length;

  const concluidos = agendamentosDoDia.filter(
    (agendamento) => agendamento.status === "concluido"
  ).length;

  const cancelados = agendamentosDoDia.filter(
    (agendamento) => agendamento.status === "cancelado"
  ).length;

  useEffect(() => {
    carregarAgendamentos();
  }, []);

  return {
    agendamentos,
    agendamentosDoDia,
    dataSelecionada,
    setDataSelecionada,
    totalAgendamentos,
    marcados,
    concluidos,
    cancelados,
    carregando,
    erro,
    atualizarStatus,
    carregarAgendamentos,
  };
}
