export interface ItemVenda {
  id_item_venda: string;
  id_venda: string;
  id_produto: string | null;
  id_servico: string | null;
  quantidade: number;
  preco_unitario: number;
  subtotal: number;
}

export interface CriarItemVenda {
  id_venda: string;
  id_produto?: string | null;
  id_servico?: string | null;
  quantidade: number;
  preco_unitario: number;
  subtotal: number;
}