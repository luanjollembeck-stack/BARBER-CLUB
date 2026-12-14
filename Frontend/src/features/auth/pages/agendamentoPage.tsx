
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaTrash,
  FaClock,
  FaCalendarAlt,
  FaCut,
} from "react-icons/fa";

import { useAgendamento } from "../hooks/use-agendamento";
import { useAuth } from "../../auth/contexts/auth.context";

export default function AgendamentoPage() {
  const navigate = useNavigate();
  const { session } = useAuth();

  const {
    barbeiros,
    selecionados,
    idFuncionario,
    data,
    horario,
    observacoes,
    carregando,
    erro,
    sucesso,
    total,
    carrinhoCarregado,
    setIdFuncionario,
    setData,
    setHorario,
    setObservacoes,
    carregarBarbeiros,
    removerServico,
    confirmarAgendamento,
  } = useAgendamento();

  const ehCliente = session?.nivel_acesso === "cliente";

  useEffect(() => {
    if (!session) {
      navigate("/login", { replace: true });
      return;
    }

    if (session.nivel_acesso !== "cliente") {
      navigate("/", { replace: true });
      return;
    }

    carregarBarbeiros();
  }, [session, navigate]);

  async function handleConfirmar() {
    const confirmado = await confirmarAgendamento();

    if (confirmado) {
      navigate("/agendamento/sucesso");
    }
  }

  const hoje = new Date();

  const dataMinima = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, "0"),
    String(hoje.getDate()).padStart(2, "0"),
  ].join("-");

  if (!session || !ehCliente) {
    return null;
  }

  if (!carrinhoCarregado) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#111111] text-[#E8DFD0]">
        Carregando carrinho...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#111111] text-[#E8DFD0]">

      <header className="flex items-center justify-between border-b border-[#44403A] px-6 py-5 md:px-10">
        <button
          onClick={() => navigate("/")}
          className="text-2xl font-bold tracking-widest text-[#C6A15B]"
        >
          BARBER CLUB
        </button>

        <button
          onClick={() => navigate("/servicos")}
          className="text-sm transition hover:text-[#C6A15B]"
        >
          Voltar aos serviços
        </button>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-14">

        <div className="mb-10">
          <p className="mb-3 text-sm tracking-[0.4em] text-[#C6A15B]">
            BARBER CLUB
          </p>

          <h1 className="text-3xl font-bold md:text-4xl">
            MEU AGENDAMENTO
          </h1>

          <p className="mt-3 text-[#A39A8C]">
            Confira seus serviços e escolha quando deseja ser atendido.
          </p>
        </div>

        <section className="mb-8 rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">

          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold">
              Serviços selecionados
            </h2>

            <FaCut className="text-xl text-[#C6A15B]" />
          </div>

          {selecionados.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-[#A39A8C]">
                Seu carrinho está vazio.
              </p>

              <button
                onClick={() => navigate("/servicos")}
                className="mt-4 font-semibold text-[#C6A15B] hover:text-[#DDC18A]"
              >
                Escolher serviços
              </button>
            </div>
          ) : (
            <div>
              {selecionados.map((servico) => (
                <div
                  key={servico.id_servico}
                  className="flex flex-col gap-3 border-b border-[#44403A] py-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <h3 className="font-semibold">
                      {servico.nome}
                    </h3>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:justify-end">
                    <span className="font-semibold text-[#C6A15B]">
                      R$ {Number(servico.preco).toFixed(2).replace(".", ",")}
                    </span>

                    <button
                      onClick={() => removerServico(servico.id_servico)}
                      className="text-red-400 transition hover:text-red-300"
                      aria-label={`Remover ${servico.nome}`}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>
              ))}

              <div className="mt-6 flex justify-end">
                <div className="text-right">
                  <p className="text-sm text-[#A39A8C]">
                    Valor total
                  </p>

                  <p className="text-2xl font-bold text-[#C6A15B]">
                    R$ {total.toFixed(2).replace(".", ",")}
                  </p>
                </div>
              </div>
            </div>
          )}
        </section>

        <section className="rounded-xl border border-[#333333] bg-[#1A1A1A] p-6">

          <h2 className="mb-6 text-xl font-bold">
            Dados do atendimento
          </h2>

          <div className="space-y-6">

            <div>
              <label className="mb-2 block text-sm text-[#A39A8C]">
                Barbeiro
              </label>

              <select
                value={idFuncionario}
                onChange={(e) => setIdFuncionario(e.target.value)}
                className="w-full rounded-lg border border-[#44403A] bg-[#111111] px-4 py-3 text-[#E8DFD0] outline-none focus:border-[#C6A15B]"
              >
                <option value="">
                  Selecione um barbeiro
                </option>

                {barbeiros.map((barbeiro) => (
                  <option
                    key={barbeiro.id_funcionario}
                    value={barbeiro.id_funcionario}
                  >
                    {barbeiro.email}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm text-[#A39A8C]">
                  <FaCalendarAlt className="text-[#C6A15B]" />
                  Data
                </label>

                <input
                  type="date"
                  min={dataMinima}
                  value={data}
                  onChange={(e) => setData(e.target.value)}
                  className="w-full rounded-lg border border-[#44403A] bg-[#111111] px-4 py-3 text-[#E8DFD0] outline-none focus:border-[#C6A15B]"
                />
              </div>

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm text-[#A39A8C]">
                  <FaClock className="text-[#C6A15B]" />
                  Horário de início
                </label>

                <input
                  type="time"
                  value={horario}
                  onChange={(e) => setHorario(e.target.value)}
                  className="w-full rounded-lg border border-[#44403A] bg-[#111111] px-4 py-3 text-[#E8DFD0] outline-none focus:border-[#C6A15B]"
                />
              </div>

            </div>

            <div>
              <label className="mb-2 block text-sm text-[#A39A8C]">
                Observações (opcional)
              </label>

              <textarea
                value={observacoes}
                onChange={(e) => setObservacoes(e.target.value)}
                placeholder="Alguma preferência para o atendimento?"
                rows={3}
                className="w-full resize-none rounded-lg border border-[#44403A] bg-[#111111] px-4 py-3 text-[#E8DFD0] outline-none focus:border-[#C6A15B]"
              />
            </div>

            {erro && (
              <p className="rounded-lg bg-red-950/50 p-3 text-sm text-red-300">
                {erro}
              </p>
            )}

            {sucesso && (
              <p className="rounded-lg bg-green-950/50 p-3 text-sm text-green-300">
                {sucesso}
              </p>
            )}

            <button
              onClick={handleConfirmar}
              disabled={carregando || selecionados.length === 0}
              className="w-full rounded-lg bg-[#C6A15B] py-4 font-bold tracking-wider text-black transition hover:bg-[#DDC18A] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {carregando
                ? "CONFIRMANDO..."
                : "CONFIRMAR AGENDAMENTO"}
            </button>

          </div>
        </section>
      </main>
    </div>
  );
}
