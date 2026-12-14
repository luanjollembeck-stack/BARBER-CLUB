
import { api } from "../../../lib/api";

import type {
  AgendamentoDashboard,
  StatusAgendamento,
} from "../types/dashboard.types";

class DashboardService {
  async getAgendamentos(data: string): Promise<AgendamentoDashboard[]> {
    const response = await api.get<AgendamentoDashboard[]>(
      "/agendamentos/dashboard",
      {
        params: { data },
      }
    );

    return response.data;
  }

  async atualizarStatus(
    id: string,
    status: StatusAgendamento
  ): Promise<boolean> {
    await api.patch(`/agendamentos/${id}/status`, {
      status,
    });

    return true;
  }
}

export const dashboardService = new DashboardService();
