export interface Comodidade {
  id_comodidade: string;
  nome: string;
  descricao: string | null;
  disponivel: boolean;
  imagem_url: string | null;
}

export interface CriarComodidade {
  nome: string;
  descricao?: string | null;
  disponivel?: boolean;
  imagem_url?: string | null;
}