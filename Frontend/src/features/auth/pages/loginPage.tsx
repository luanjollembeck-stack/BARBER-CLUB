
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation } from "react-router-dom";

import { useLogin } from "../hooks/use-login";

import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const location = useLocation();

  // Recupera a página que o usuário tentou acessar antes do login
  const origem = location.state?.from;

  const destino =
    typeof origem === "string"
      ? origem
      : origem?.pathname;

  const {
    mutate: login,
    isPending,
    error,
  } = useLogin(destino);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    login({
      email,
      senha,
    });
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#111111] px-4 py-10">
      <div className="flex items-center gap-1">
        <h2 className="text-3xl font-black tracking-[0.2em] text-[#E8DFD0]">
          BARBER
        </h2>

        <h2 className="text-3xl font-black tracking-[0.2em] text-[#C6A15B]">
          CLUB
        </h2>
      </div>

      <div className="mt-3 h-[2px] w-20 rounded-full bg-[#C6A15B]" />

      <div className="mb-8 mt-10 text-center">
        <p className="mb-3 text-3xl font-bold tracking-wide text-[#C6A15B]">
          Bem-vindo de volta
        </p>

        <p className="text-sm text-[#A39A8C]">
          Entre na sua conta e aproveite nossos serviços.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex w-full max-w-md flex-col gap-6 rounded-lg border border-[#C6A15B]/30 bg-[#1A1A1A] p-8 shadow-[0_15px_50px_rgba(0,0,0,0.5)]"
      >
        <div className="flex-1">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
            E-mail
          </label>

          <input
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="voce@email.com"
            className="w-full rounded-md border border-[#44403A] bg-[#111111] px-4 py-3.5 text-sm text-[#E8DFD0] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
          />
        </div>

        <div className="flex-1">
          <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
            Senha
          </label>

          <div className="relative">
            <input
              type={mostrarSenha ? "text" : "password"}
              required
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              placeholder="Sua senha"
              className="w-full rounded-md border border-[#44403A] bg-[#111111] px-4 py-3.5 pr-12 text-sm text-[#E8DFD0] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
            />

            <button
              type="button"
              onClick={() => setMostrarSenha(!mostrarSenha)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-sm text-[#C6A15B] transition hover:text-[#DDC18A]"
            >
              {mostrarSenha ? (
                <FaRegEyeSlash size={20} />
              ) : (
                <FaRegEye size={20} />
              )}
            </button>
          </div>
        </div>

        {error && (
          <p className="text-sm font-medium text-red-400">
            E-mail ou senha inválidos.
          </p>
        )}

        <button
          type="submit"
          disabled={isPending}
          className="mt-2 w-full cursor-pointer rounded-md bg-[#C6A15B] py-3.5 text-sm font-black tracking-[0.2em] text-[#111111] transition duration-300 hover:bg-[#DDC18A] hover:shadow-[0_0_20px_rgba(198,161,91,0.2)] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isPending ? "ENTRANDO..." : "ENTRAR"}
        </button>

        <p className="text-center text-[10px] uppercase tracking-[0.2em] text-[#77716A]">
          Tradição • Estilo • Qualidade
        </p>
      </form>

      <div className="mt-8 flex items-center gap-1 text-sm">
        <p className="text-[#A39A8C]">
          Ainda não tem conta?
        </p>

        <Link
          to="/cadastro"
          className="rounded-sm font-bold text-[#C6A15B] underline underline-offset-4 transition hover:text-[#DDC18A]"
        >
          Cadastre-se
        </Link>
      </div>

      <Link
        to="http://localhost:5173"
        className="mt-6 rounded-sm text-xs uppercase tracking-widest text-[#77716A] transition hover:text-[#C6A15B]"
      >
        ← Voltar para a página inicial
      </Link>
    </div>
  );
}
