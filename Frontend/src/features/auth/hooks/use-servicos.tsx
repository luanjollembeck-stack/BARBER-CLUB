import { useQuery } from "@tanstack/react-query";
import { getServicos } from "../services/servicos.service";

export function useServicos() {
  return useQuery({
    queryKey: ["servicos"],
    queryFn: getServicos, // Tudo que é para "pegar" apenas para o método GET
  });
}