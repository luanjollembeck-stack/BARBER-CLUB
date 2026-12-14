
import type {
  AgendamentoDashboard,
  StatusAgendamento,
} from "../types/dashboard.types";

function dataHoje(): string {
  const hoje = new Date();

  const ano = hoje.getFullYear();
  const mes = String(hoje.getMonth() + 1).padStart(2, "0");
  const dia = String(hoje.getDate()).padStart(2, "0");

  return `${ano}-${mes}-${dia}`;
}

const agendamentosMock: AgendamentoDashboard[] = [
  {
    id_agendamento: "1",
    cliente: "João Silva",
    servicos: ["Degradê", "Barba Tradicional"],
    data_agendamento: dataHoje(),
    hora_inicio: "09:00",
    status: "marcado",
  },
  {
    id_agendamento: "2",
    cliente: "Pedro Santos",
    servicos: ["Corte Tradicional"],
    data_agendamento: dataHoje(),
    hora_inicio: "10:00",
    status: "marcado",
  },
  {
    id_agendamento: "3",
    cliente: "Lucas Costa",
    servicos: ["Corte na Navalha"],
    data_agendamento: dataHoje(),
    hora_inicio: "11:30",
    status: "marcado",
  },
  {
    id_agendamento: "4",
    cliente: "Gabriel Oliveira",
    servicos: ["Platinado"],
    data_agendamento: dataHoje(),
    hora_inicio: "13:00",
    status: "concluido",
  },
  {
    id_agendamento: "5",
    cliente: "Matheus Souza",
    servicos: ["Corte Tradicional", "Sobrancelha"],
    data_agendamento: dataHoje(),
    hora_inicio: "14:30",
    status: "marcado",
  },
  {
    id_agendamento: "6",
    cliente: "Rafael Martins",
    servicos: ["Barba Tradicional"],
    data_agendamento: dataHoje(),
    hora_inicio: "16:00",
    status: "marcado",
  },
  {
    id_agendamento: "7",
    cliente: "Felipe Costa",
    servicos: ["Degradê"],
    data_agendamento: dataHoje(),
    hora_inicio: "17:00",
    status: "cancelado",
  },
  {
    id_agendamento: "8",
    cliente: "Bruno Almeida",
    servicos: ["Corte Tradicional"],
    data_agendamento: dataHoje(),
    hora_inicio: "18:00",
    status: "concluido",
  },
];

class DashboardService {
  async getAgendamentos(): Promise<AgendamentoDashboard[]> {
    return [...agendamentosMock];
  }

  async atualizarStatus(
    id: string,
    status: StatusAgendamento
  ): Promise<boolean> {
    const agendamento = agendamentosMock.find(
      (item) => item.id_agendamento === id
    );

    if (!agendamento) {
      return false;
    }

    agendamento.status = status;

    return true;
  }
}

export const dashboardService = new DashboardService();
