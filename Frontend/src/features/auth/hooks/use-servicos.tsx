import { useQuery } from "@tanstack/react-query";
import { getServicos } from "../services/servicos.service";

export function useServicos() {
  return useQuery({
    queryKey: ["servicos"],
    queryFn: getServicos,
  });
}