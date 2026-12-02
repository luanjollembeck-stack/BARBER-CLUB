import { useQuery } from "@tanstack/react-query";
import { getPlanos } from "../services/planos.service";

export function usePlanos() {
  return useQuery({
    queryKey: ["planos"],
    queryFn: getPlanos,
  });
}