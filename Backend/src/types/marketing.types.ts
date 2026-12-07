export type TipoMarketing =
  | "barbearia"
  | "profissional"
  | "produto"
  | "trabalho"
  | "promocao";

export interface Marketing {
  id_marketing: string;
  id_funcionario: string | null;
  id_produto: string | null;
  titulo: string | null;
  descricao: string | null;
  tipo: TipoMarketing;
  imagem_url: string | null;
  video_url: string | null;
  destaque: boolean;
  ativo: boolean;
  criado_em: string;
}

export interface CriarMarketing {
  id_funcionario?: string | null;
  id_produto?: string | null;
  titulo?: string | null;
  descricao?: string | null;
  tipo: TipoMarketing;
  imagem_url?: string | null;
  video_url?: string | null;
  destaque?: boolean;
}