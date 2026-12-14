import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { usePlanos } from "../hooks/use-planos";

export default function PlanosPage() {

  const { data: planos, isLoading, isError } = usePlanos();

  return (
    <div className="min-h-screen bg-[#111111] text-[#E8DFD0] px-6 py-16">
      <div className="max-w-7xl mx-auto">

        {/* Título */}
        <div className="text-center mb-14">
          <span className="text-[#C6A15B] tracking-[4px] text-sm">
            BARBER CLUB
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            NOSSOS PLANOS
          </h1>

          <p className="text-[#A39A8C] mt-4 max-w-xl mx-auto">
            Escolha o plano ideal para manter seu estilo sempre em dia.
            Mais vantagens, economia e cuidado com você.
          </p>
        </div>

        {/* Carregamento */}
        {isLoading && (
          <p className="text-center text-[#A39A8C] py-16">
            Carregando planos...
          </p>
        )}

        {/* Erro */}
        {isError && (
          <p className="text-center text-red-400 py-16">
            Não foi possível carregar os planos. Tente novamente.
          </p>
        )}

        {/* Sem planos */}
        {!isLoading && !isError && planos?.length === 0 && (
          <p className="text-center text-[#A39A8C] py-16">
            Nenhum plano disponível no momento.
          </p>
        )}

        {/* Cards */}
        {!isLoading && !isError && planos && planos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {planos.map((plano) => (
              <div
                key={plano.id_plano}
                className={`relative bg-[#1A1A1A] border rounded-lg p-8 flex flex-col
                  ${plano.periodo === "trimestral"
                    ? "border-[#C6A15B] shadow-[0_0_20px_rgba(198,161,91,0.12)]"
                    : "border-[#44403A]"
                  }`}
              >

                {/* Destaque */}
                {plano.periodo === "trimestral" && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2
                    bg-[#C6A15B] text-[#111111] text-xs font-bold
                    px-5 py-2 rounded-full whitespace-nowrap">
                    MELHOR CUSTO POR MÊS
                  </span>
                )}

                {/* Nome */}
                <h2 className="text-2xl font-bold text-[#C6A15B]">
                  {plano.nome}
                </h2>

                <p className="text-[#A39A8C] text-sm mt-3">
                  {plano.descricao}
                </p>

                {/* Preço */}
                <div className="my-8">
                  <span className="text-sm text-[#A39A8C]">R$</span>

                  <span className="text-4xl font-bold ml-1">
                    {Number(plano.preco).toLocaleString("pt-BR", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>

                  <span className="text-[#A39A8C] ml-2">
                    / {plano.periodo}
                  </span>
                </div>

                <div className="border-t border-[#44403A] mb-6" />

                {/* Benefícios */}
                <div className="flex-1 space-y-5">

                  <div>
                    <p className="text-[#A39A8C] text-sm">
                      Serviços disponíveis
                    </p>

                    <p className="text-lg font-semibold">
                      {plano.quantidade_servicos ?? 0} serviços
                    </p>
                  </div>

                  <div>
                    <p className="text-[#A39A8C] text-sm">
                      Desconto em produtos
                    </p>

                    <p className="text-lg font-semibold">
                      {Number(plano.desconto_produtos)}%
                    </p>
                  </div>

                  <div>
                    <p className="text-[#A39A8C] text-sm">
                      Benefícios exclusivos
                    </p>

                    <p className="text-base">
                      {plano.beneficios || "Consulte os benefícios"}
                    </p>
                  </div>

                </div>

                {/* Botão */}
                <a
                  href={`https://wa.me/5548984678115?text=${encodeURIComponent(
                    `Olá! Tenho interesse no ${plano.nome} da Barber Club (${plano.periodo}). Gostaria de saber mais informações sobre como contratar esse plano.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-10 block text-center bg-[#C6A15B]
    text-[#111111] font-bold py-3 rounded-md
    hover:bg-[#DDC18A] transition"
                >
                  ESCOLHER PLANO
                </a>
              </div>
            ))}

          </div>
        )}

        {/* WhatsApp */}
        <div className="text-center mt-14">
          <p className="text-[#A39A8C] mb-5">
            Ficou com alguma dúvida sobre nossos planos?
          </p>

          <a
            href={"http://wa.me/5548984678115"}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3
              border border-[#C6A15B] text-[#C6A15B]
              font-bold px-8 py-4 rounded-md
              hover:bg-[#C6A15B] hover:text-[#111111]
              transition duration-300"
          >
            <FaWhatsapp size={22} />
            CONVERSAR PELO WHATSAPP
          </a>
        </div>

        {/* Rodapé */}
        <div className="text-center mt-16">
          <p className="text-[#A39A8C]">
            Ainda tem dúvidas?
          </p>

          <Link
            to="http://localhost:5173"
            className="inline-block mt-3 text-[#C6A15B]
              hover:text-[#DDC18A] transition"
          >
            Voltar para a página inicial
          </Link>
        </div>

      </div>
    </div>
  );
}
