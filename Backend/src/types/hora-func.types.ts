export interface HorarioFuncionario {
  id_horario: string;
  id_funcionario: string;
  dia_semana: number;
  hora_inicio: string;
  hora_fim: string;
  intervalo_inicio: string | null;
  intervalo_fim: string | null;
  ativo: boolean;
}

export interface CriarHorarioFuncionario {
  id_funcionario: string;
  dia_semana: number;
  hora_inicio: string;
  hora_fim: string;
  intervalo_inicio?: string | null;
  intervalo_fim?: string | null;
}