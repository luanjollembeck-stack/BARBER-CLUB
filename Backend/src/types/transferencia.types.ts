export interface Transferencia {
  id_transferencia: string;
  banco_origem: string;
  banco_destino: string;
  valor: number;
  data_transferencia: string;
  descricao: string | null;
  comprovante_url: string | null;
}

export interface CriarTransferencia {
  banco_origem: string;
  banco_destino: string;
  valor: number;
  descricao?: string | null;
  comprovante_url?: string | null;
}