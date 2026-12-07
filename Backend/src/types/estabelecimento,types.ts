export interface Estabelecimento {
  id_estabelecimento: string;
  nome: string;
  telefone: string | null;
  email: string | null;
  endereco: string | null;
  numero: string | null;
  bairro: string | null;
  cidade: string | null;
  estado: string | null;
  cep: string | null;
  latitude: number | null;
  longitude: number | null;
  google_maps_url: string | null;
  waze_url: string | null;
  horario_funcionamento: string | null;
  descricao: string | null;
}

export interface CriarEstabelecimento {
  nome: string;
  telefone?: string | null;
  email?: string | null;
  endereco?: string | null;
  numero?: string | null;
  bairro?: string | null;
  cidade?: string | null;
  estado?: string | null;
  cep?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  google_maps_url?: string | null;
  waze_url?: string | null;
  horario_funcionamento?: string | null;
  descricao?: string | null;
}