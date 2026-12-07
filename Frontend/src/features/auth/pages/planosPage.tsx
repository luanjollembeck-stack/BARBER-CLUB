
import { Link } from "react-router-dom";

interface Plano {
  nome: string;
  periodo: string;
  preco: number;
  descricao: string;
  quantidade_servicos: number;
  desconto_produtos: number;
  beneficios: string;
}

const planos: Plano[] = [
  {
    nome: "Plano Mensal",
    periodo: "mensal",
    preco: 79.90,
    descricao: "Plano mensal de cuidados",
    quantidade_servicos: 2,
    desconto_produtos: 10,
    beneficios: "Prioridade no agendamento",
  },
  {
    nome: "Plano Trimestral",
    periodo: "trimestral",
    preco: 219.90,
    descricao: "Plano de três meses",
    quantidade_servicos: 6,
    desconto_produtos: 15,
    beneficios: "Prioridade e sobrancelha grátis",
  },
  {
    nome: "Plano Anual",
    periodo: "anual",
    preco: 799.90,
    descricao: "Plano anual de cuidados",
    quantidade_servicos: 24,
    desconto_produtos: 20,
    beneficios: "Prioridade e benefícios exclusivos",
  },
];

export default function PlanosPage() {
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

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {planos.map((plano) => (
            <div
              key={plano.periodo}
              className={`relative bg-[#1A1A1A] border rounded-lg p-8 flex flex-col
                ${
                  plano.periodo === "anual"
                    ? "border-[#C6A15B] shadow-[0_0_20px_rgba(198,161,91,0.12)]"
                    : "border-[#44403A]"
                }`}
            >

              {plano.periodo === "anual" && (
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
                  {plano.preco.toLocaleString("pt-BR", {
                    minimumFractionDigits: 2,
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
                    {plano.quantidade_servicos} serviços
                  </p>
                </div>

                <div>
                  <p className="text-[#A39A8C] text-sm">
                    Desconto em produtos
                  </p>

                  <p className="text-lg font-semibold">
                    {plano.desconto_produtos}%
                  </p>
                </div>

                <div>
                  <p className="text-[#A39A8C] text-sm">
                    Benefícios exclusivos
                  </p>

                  <p className="text-base">
                    {plano.beneficios}
                  </p>
                </div>

              </div>

              {/* Botão */}
              <Link
                to={`/cadastro?plano=${plano.periodo}`}
                className="mt-10 block text-center bg-[#C6A15B]
                  text-[#111111] font-bold py-3 rounded-md
                  hover:bg-[#DDC18A] transition"
              >
                ESCOLHER PLANO
              </Link>

            </div>
          ))}

        </div>

        {/* Rodapé */}
        <div className="text-center mt-16">
          <p className="text-[#A39A8C]">
            Ainda tem dúvidas?
          </p>

          <Link
            to="https://barber-club-zeta.vercel.app/"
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
