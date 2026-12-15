
import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useRegister } from "../hooks/use-cadastro";
import type { RegisterCredentials } from "../types/auth.types";

import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

export default function RegisterPage() {
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [telefone, setTelefone] = useState("");
    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [confirmarSenha, setConfirmarSenha] = useState("");

    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmacao, setMostrarConfirmacao] = useState(false);
    const [erroSenha, setErroSenha] = useState("");

    const [tipoUsuario, setTipoUsuario] = useState<
        "cliente" | "barbeiro"
    >("cliente");

    const { mutate: cadastrar, isPending, error } = useRegister();

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (senha !== confirmarSenha) {
            setErroSenha("As senhas não coincidem.");
            return;
        }

        setErroSenha("");

        const dadosCadastro: RegisterCredentials = {
            nome,
            telefone,
            email,
            senha,
            tipoUsuario,
        };

        console.log("Dados enviados:", dadosCadastro);

        cadastrar(dadosCadastro, {
            onSuccess: () => {
                alert(
                    tipoUsuario === "barbeiro"
                        ? "Cadastro de barbeiro realizado com sucesso!"
                        : "Cadastro de cliente realizado com sucesso!"
                );

                navigate("/login");
            },
            onError: (erro) => {
                console.error("Erro no cadastro:", erro);
            },
        });
    }

    function mascaraTelefone(valor: string) {
        return valor
            .replace(/\D/g, "")
            .replace(/^(\d{2})(\d)/, "($1) $2")
            .replace(/(\d{5})(\d)/, "$1-$2")
            .slice(0, 15);
    }

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#111111] px-4 py-10">

            {/* Logo */}
            <div className="flex items-center gap-1">
                <h2 className="text-3xl font-black tracking-[0.2em] text-[#E8DFD0]">
                    BARBER
                </h2>

                <h2 className="text-3xl font-black tracking-[0.2em] text-[#C6A15B]">
                    CLUB
                </h2>
            </div>

            <div className="mt-3 h-[2px] w-20 rounded-full bg-[#C6A15B]" />

            {/* Título */}
            <div className="mb-8 mt-10 text-center">
                <p className="mb-3 text-3xl font-bold tracking-wide text-[#C6A15B]">
                    Crie sua conta
                </p>

                <p className="text-sm text-[#A39A8C]">
                    Faça seu cadastro e aproveite nossos serviços.
                </p>
            </div>

            {/* Formulário */}
            <form
                onSubmit={handleSubmit}
                className="flex w-full max-w-md flex-col gap-5 rounded-lg border border-[#C6A15B]/30 bg-[#1A1A1A] p-8 shadow-[0_15px_50px_rgba(0,0,0,0.5)]"
            >

                {/* Nome */}
                <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                        Nome completo
                    </label>

                    <input
                        type="text"
                        required
                        maxLength={150}
                        value={nome}
                        onChange={(event) => setNome(event.target.value)}
                        placeholder="Seu nome completo"
                        className="w-full rounded-md border border-[#44403A] bg-[#111111] px-4 py-3.5 text-sm text-[#E8DFD0] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                    />
                </div>

                {/* Telefone */}
                <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                        Telefone
                    </label>

                    <input
                        type="tel"
                        required
                        maxLength={15}
                        value={telefone}
                        onChange={(event) =>
                            setTelefone(mascaraTelefone(event.target.value))
                        }
                        placeholder="(00) 00000-0000"
                        className="w-full rounded-md border border-[#44403A] bg-[#111111] px-4 py-3.5 text-sm text-[#E8DFD0] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                    />
                </div>

                {/* Tipo de usuário */}
                <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                        Tipo de conta
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                        <button
                            type="button"
                            onClick={() => setTipoUsuario("cliente")}
                            className={`rounded-md border py-3 text-sm font-bold transition ${tipoUsuario === "cliente"
                                ? "border-[#C6A15B] bg-[#C6A15B] text-[#111111]"
                                : "border-[#44403A] bg-[#111111] text-[#A39A8C]"
                                }`}
                        >
                            Cliente
                        </button>

                        <button
                            type="button"
                            onClick={() => setTipoUsuario("barbeiro")}
                            className={`rounded-md border py-3 text-sm font-bold transition ${tipoUsuario === "barbeiro"
                                ? "border-[#C6A15B] bg-[#C6A15B] text-[#111111]"
                                : "border-[#44403A] bg-[#111111] text-[#A39A8C]"
                                }`}
                        >
                            Barbeiro
                        </button>
                    </div>
                </div>

                {/* Email */}
                <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                        E-mail
                    </label>

                    <input
                        type="email"
                        required
                        maxLength={150}
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="voce@email.com"
                        className="w-full rounded-md border border-[#44403A] bg-[#111111] px-4 py-3.5 text-sm text-[#E8DFD0] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                    />
                </div>

                {/* Senha */}
                <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                        Senha
                    </label>

                    <div className="relative">
                        <input
                            type={mostrarSenha ? "text" : "password"}
                            required
                            minLength={6}
                            value={senha}
                            onChange={(event) => setSenha(event.target.value)}
                            placeholder="Crie uma senha"
                            className="w-full rounded-md border border-[#44403A] bg-[#111111] px-4 py-3.5 pr-12 text-sm text-[#E8DFD0] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                        />

                        <button
                            type="button"
                            onClick={() => setMostrarSenha(!mostrarSenha)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C6A15B] transition hover:text-[#DDC18A]"
                            aria-label={mostrarSenha ? "Ocultar senha" : "Exibir senha"}
                        >
                            {mostrarSenha ? (
                                <FaRegEyeSlash size={20} />
                            ) : (
                                <FaRegEye size={20} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Confirmar senha */}
                <div>
                    <label className="mb-2 block text-xs font-bold uppercase tracking-widest text-[#C6A15B]">
                        Confirmar senha
                    </label>

                    <div className="relative">
                        <input
                            type={mostrarConfirmacao ? "text" : "password"}
                            required
                            minLength={6}
                            value={confirmarSenha}
                            onChange={(event) => {
                                setConfirmarSenha(event.target.value);
                                setErroSenha("");
                            }}
                            placeholder="Digite sua senha novamente"
                            className="w-full rounded-md border border-[#44403A] bg-[#111111] px-4 py-3.5 pr-12 text-sm text-[#E8DFD0] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] focus:ring-1 focus:ring-[#C6A15B]/30"
                        />

                        <button
                            type="button"
                            onClick={() => setMostrarConfirmacao(!mostrarConfirmacao)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C6A15B] transition hover:text-[#DDC18A]"
                            aria-label={mostrarConfirmacao ? "Ocultar senha" : "Exibir senha"}
                        >
                            {mostrarConfirmacao ? (
                                <FaRegEyeSlash size={20} />
                            ) : (
                                <FaRegEye size={20} />
                            )}
                        </button>
                    </div>
                </div>

                {/* Erros */}
                {(erroSenha || error) && (
                    <p className="text-sm font-medium text-red-400">
                        {erroSenha || "Não foi possível realizar o cadastro."}
                    </p>
                )}

                {/* Botão */}
                <button
                    type="submit"
                    disabled={isPending}
                    className="mt-2 w-full cursor-pointer rounded-md bg-[#C6A15B] py-3.5 text-sm font-black tracking-[0.2em] text-[#111111] transition duration-300 hover:bg-[#DDC18A] hover:shadow-[0_0_20px_rgba(198,161,91,0.2)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isPending ? "CADASTRANDO..." : "CRIAR CONTA"}
                </button>

                <p className="text-center text-[10px] uppercase tracking-[0.2em] text-[#77716A]">
                    Tradição • Estilo • Qualidade
                </p>
            </form>

            {/* Login */}
            <div className="mt-8 flex items-center gap-1 text-sm">
                <p className="text-[#A39A8C]">
                    Já possui uma conta?
                </p>

                <Link
                    to="/login"
                    className="font-bold text-[#C6A15B] underline underline-offset-4 transition hover:text-[#DDC18A]"
                >
                    Entrar
                </Link>
            </div>

            {/* Voltar */}
            <Link
                to="/"
                className="mt-6 text-xs uppercase tracking-widest text-[#77716A] transition hover:text-[#C6A15B]"
            >
                ← Voltar para a página inicial
            </Link>

        </div>
    );
}
