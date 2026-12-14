
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { login } from "../services/auth.service";
import { useAuth } from "../contexts/auth.context";

export function useLogin(destino?: string) {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  return useMutation({
    mutationFn: login,

    onSuccess: (res) => {
      const sessao = {
        ...res.usuario,
        token: res.token,
      };

      signIn(sessao);

      if (sessao.nivel_acesso === "barbeiro") {
        navigate("/barbeiro", { replace: true });
        return;
      }

      if (sessao.nivel_acesso === "cliente") {
        navigate(destino || "/agendamento/sucesso", {
          replace: true,
        });
      }
    },
  });
}
