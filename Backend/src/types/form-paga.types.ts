export interface FormaPagamento {
  id_forma_pagamento: string;
  nome: string;
  ativo: boolean;
}

export interface CriarFormaPagamento {
  nome: string;
}