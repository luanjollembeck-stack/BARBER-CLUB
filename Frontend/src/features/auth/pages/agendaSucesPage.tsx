
import { useNavigate } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

export default function AgendamentoSucessoPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111111] px-6 text-[#E8DFD0]">
      <div className="w-full max-w-lg rounded-2xl border border-[#333333] bg-[#1A1A1A] p-8 text-center">

        <FaCheckCircle className="mx-auto mb-6 text-6xl text-green-400" />

        <h1 className="mb-4 text-3xl font-bold">
          AGENDAMENTO CONFIRMADO!
        </h1>

        <p className="mb-8 text-[#A39A8C]">
          Seu horário foi reservado com sucesso.
          Estamos esperando por você!
        </p>

        <button
          onClick={() => navigate("http://localhost:5173")}
          className="w-full rounded-lg bg-[#C6A15B] py-4 font-bold text-black transition hover:bg-[#DDC18A]"
        >
          VOLTAR AO INÍCIO
        </button>

      </div>
    </div>
  );
}
