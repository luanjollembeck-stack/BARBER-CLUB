
import { useEffect } from "react";

import {
    FaCalendarAlt,
    FaClock,
    FaCut,
    FaCheck,
    FaHourglassHalf,
    FaTimes,
} from "react-icons/fa";

import { useAuth } from "../../auth/contexts/auth.context";
import { useDashboard } from "../hooks/use-dashboard";

import type { StatusAgendamento } from "../types/dashboard.types";

export default function BarbeiroDashboard() {
    const { session } = useAuth();

    const {
        agendamentosDoDia,
        dataSelecionada,
        setDataSelecionada,
        totalAgendamentos,
        marcados,
        concluidos,
        cancelados,
        carregando,
        erro,
        atualizarStatus,
    } = useDashboard();

    useEffect(() => {
        if (session && session.nivel_acesso !== "barbeiro") {
            window.location.href = "/";
        }
    }, [session]);

    function obterStatus(status: StatusAgendamento) {
        const estilos = {
            marcado: {
                texto: "Marcado",
                classe: "bg-yellow-500/10 text-yellow-400",
            },
            concluido: {
                texto: "Concluído",
                classe: "bg-green-500/10 text-green-400",
            },
            cancelado: {
                texto: "Cancelado",
                classe: "bg-red-500/10 text-red-400",
            },
        };

        return estilos[status];
    }

    if (!session) {
        return (
            <div className="min-h-screen bg-[#111111] flex items-center justify-center text-[#E8DFD0]">
                Carregando...
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-[#111111] px-6 py-10 text-[#E8DFD0] md:px-12">
            <div className="mx-auto max-w-7xl">

                {/* Cabeçalho */}
                <header className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                    <div>
                        <p className="mb-2 text-sm uppercase tracking-[0.3em] text-[#C6A15B]">
                            Barber Club
                        </p>

                        <h1 className="text-3xl font-bold md:text-4xl">
                            Dashboard do Barbeiro
                        </h1>

                        <p className="mt-2 text-[#A39A8C]">
                            Acompanhe os cortes e agendamentos do dia.
                        </p>
                    </div>

                    <a
                        href="http://localhost:5173"
                        className="w-fit rounded-lg border border-[#C6A15B] px-5 py-3 text-sm font-semibold text-[#C6A15B] transition hover:bg-[#C6A15B] hover:text-[#111111]"
                    >
                        Voltar ao início
                    </a>
                </header>

                {/* Seleção de data */}
                <section className="mb-8 rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">
                    <label className="mb-3 flex items-center gap-2 text-sm text-[#A39A8C]">
                        <FaCalendarAlt className="text-[#C6A15B]" />
                        Selecionar data
                    </label>

                    <input
                        type="date"
                        value={dataSelecionada}
                        onChange={(e) => setDataSelecionada(e.target.value)}
                        className="rounded-lg border border-[#44403A] bg-[#111111] px-4 py-3 text-[#E8DFD0] outline-none focus:border-[#C6A15B]"
                    />
                </section>

                {/* Resumo */}
                <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-sm text-[#A39A8C]">
                                Agendamentos ativos
                            </span>
                            <FaCalendarAlt className="text-xl text-[#C6A15B]" />
                        </div>

                        <p className="text-3xl font-bold">
                            {totalAgendamentos}
                        </p>
                    </div>

                    <div className="rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-sm text-[#A39A8C]">
                                Marcados
                            </span>
                            <FaHourglassHalf className="text-xl text-yellow-400" />
                        </div>

                        <p className="text-3xl font-bold">{marcados}</p>
                    </div>

                    <div className="rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-sm text-[#A39A8C]">
                                Concluídos
                            </span>
                            <FaCheck className="text-xl text-green-400" />
                        </div>

                        <p className="text-3xl font-bold">{concluidos}</p>
                    </div>

                    <div className="rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <span className="text-sm text-[#A39A8C]">
                                Cancelados
                            </span>
                            <FaTimes className="text-xl text-red-400" />
                        </div>

                        <p className="text-3xl font-bold">{cancelados}</p>
                    </div>

                </section>

                {/* Lista de agendamentos */}
                <section className="rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">

                    <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                        <h2 className="text-xl font-bold">
                            Cortes do dia
                        </h2>

                        <span className="text-sm text-[#A39A8C]">
                            {agendamentosDoDia.length} agendamento(s)
                        </span>
                    </div>

                    {erro && (
                        <p className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
                            {erro}
                        </p>
                    )}

                    {carregando ? (
                        <p className="py-10 text-center text-[#A39A8C]">
                            Carregando agendamentos...
                        </p>
                    ) : agendamentosDoDia.length === 0 ? (
                        <div className="py-12 text-center">
                            <FaCalendarAlt className="mx-auto mb-4 text-4xl text-[#555555]" />

                            <p className="text-[#A39A8C]">
                                Não existem agendamentos para esta data.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {agendamentosDoDia.map((agendamento) => {
                                const status = obterStatus(agendamento.status);

                                return (
                                    <article
                                        key={agendamento.id_agendamento}
                                        className="rounded-xl border border-[#333333] bg-[#111111] p-5"
                                    >
                                        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

                                            <div className="flex items-start gap-4">
                                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#C6A15B]/10">
                                                    <FaCut className="text-xl text-[#C6A15B]" />
                                                </div>

                                                <div>
                                                    <h3 className="font-bold">
                                                        {agendamento.cliente}
                                                    </h3>

                                                    <div className="mt-2 flex items-center gap-2 text-sm text-[#A39A8C]">
                                                        <FaClock />
                                                        {agendamento.hora_inicio}
                                                    </div>

                                                    <div className="mt-3 flex flex-wrap gap-2">
                                                        {agendamento.servicos.map((servico, index) => (
                                                            <span
                                                                key={`${servico}-${index}`}
                                                                className="rounded-full bg-[#C6A15B]/10 px-3 py-1 text-xs text-[#C6A15B]"
                                                            >
                                                                {servico}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="flex flex-wrap items-center gap-3">
                                                <span
                                                    className={`rounded-full px-3 py-2 text-xs font-semibold ${status.classe}`}
                                                >
                                                    {status.texto}
                                                </span>

                                                {agendamento.status === "marcado" && (
                                                    <>
                                                        <button
                                                            onClick={() =>
                                                                atualizarStatus(
                                                                    agendamento.id_agendamento,
                                                                    "concluido"
                                                                )
                                                            }
                                                            className="rounded-lg bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-400 transition hover:bg-green-500/20"
                                                        >
                                                            <FaCheck className="mr-2 inline" />
                                                            Concluir
                                                        </button>

                                                        <button
                                                            onClick={() =>
                                                                atualizarStatus(
                                                                    agendamento.id_agendamento,
                                                                    "cancelado"
                                                                )
                                                            }
                                                            className="rounded-lg bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 transition hover:bg-red-500/20"
                                                        >
                                                            <FaTimes className="mr-2 inline" />
                                                            Cancelar
                                                        </button>
                                                    </>
                                                )}
                                            </div>

                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}

                </section>
            </div>
        </main>
    );
}
