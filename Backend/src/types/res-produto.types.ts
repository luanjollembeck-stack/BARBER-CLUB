export type StatusReserva =
  | "reservado"
  | "vendido"
  | "cancelado"
  | "expirado";

export interface ReservaProduto {
  id_reserva: string;
  id_cliente: string;
  id_produto: string;
  id_agendamento: string | null;
  quantidade: number;
  data_reserva: string;
  data_expiracao: string | null;
  status: StatusReserva;
}

export interface CriarReservaProduto {
  id_cliente: string;
  id_produto: string;
  id_agendamento?: string | null;
  quantidade: number;
  data_expiracao?: string | null;
}