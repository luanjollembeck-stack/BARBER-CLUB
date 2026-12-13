import { useMutation } from "@tanstack/react-query";
import { cadastro } from "../services/auth.service";
import type { RegisterCredentials } from "../types/auth.types";

export function useRegister() {
    return useMutation({
        mutationFn: (dados: RegisterCredentials) => cadastro(dados),
    });
}