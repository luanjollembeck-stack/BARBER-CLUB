
import { Link } from "react-router-dom";

const categorias = [
  {
    titulo: "Cabelos",
    servicos: [
      ["Corte Tradicional / Social", "Corte clássico, elegante e personalizado."],
      ["Degradê (Fade)", "Degradê com transição suave e acabamento preciso."],
      ["Corte na Navalha", "Corte com navalha para um visual diferenciado."],
      ["Pezinho (Acabamento)", "Contorno e acabamento para manter o corte alinhado."],
      ["Lavagem e Finalização", "Lavagem dos fios e finalização com penteado."],
    ],
  },
  {
    titulo: "Cuidados de Rosto",
    servicos: [
      ["Barba Tradicional", "Aparar, modelar e alinhar a barba."],
      ["Barboterapia", "Tratamento com toalha quente e cuidado especial."],
      ["Design de Sobrancelha", "Modelagem e alinhamento das sobrancelhas."],
      ["Depilação Facial", "Remoção dos pelos faciais com cera."],
      ["Limpeza de Pele / Máscara Negra", "Limpeza facial para cuidar da pele."],
    ],
  },
  {
    titulo: "Química Capilar",
    servicos: [
      ["Selagem ou Progressiva", "Redução do volume e alinhamento dos fios."],
      ["Hidratação e Reconstrução", "Tratamento para recuperar a saúde dos cabelos."],
      ["Platinado / Luzes", "Descoloração global ou mechas nos fios."],
      ["Pigmentação", "Coloração para barba ou cabelo."],
    ],
  },
  {
    titulo: "Combos",
    servicos: [
      ["Combo Cabelo + Barba", "Corte de cabelo acompanhado de barba."],
      ["Combo Completo", "Cabelo, barba e design de sobrancelha."],
      ["Dia do Noivo", "Preparação especial para um dia inesquecível."],
    ],
  },
];

export default function ServicosPage() {
  return (
    <div className="min-h-screen bg-[#111111] text-[#E8DFD0]">

      {/* Navbar */}
      <nav className="flex items-center justify-between border-b border-[#44403A] px-8 py-5">
        <Link to="/" className="text-2xl font-bold tracking-widest text-[#C6A15B]">
          BARBER CLUB
        </Link>

        <Link to="https://barber-club-zeta.vercel.app/" className="text-sm transition hover:text-[#C6A15B]">
          Voltar ao início
        </Link>
      </nav>

      {/* Cabeçalho */}
      <section className="px-6 py-16 text-center">
        <p className="mb-3 text-sm tracking-[0.4em] text-[#C6A15B]">
          BARBER CLUB
        </p>

        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          NOSSOS SERVIÇOS
        </h1>

        <p className="mx-auto max-w-xl text-[#A39A8C]">
          Cuidado, estilo e qualidade em cada detalhe.
          Conheça todos os nossos serviços.
        </p>
      </section>

      {/* Lista de serviços */}
      <main className="mx-auto max-w-5xl space-y-14 px-6 pb-20">
        {categorias.map((categoria, index) => (
          <section key={categoria.titulo}>

            {/* Título */}
            <div className="mb-5 border-b border-[#C6A15B] pb-4">
              <p className="mb-2 text-xs tracking-[0.3em] text-[#C6A15B]">
                0{index + 1} — BARBER CLUB
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                {categoria.titulo}
              </h2>
            </div>

            {/* Linhas horizontais */}
            <div>
              {categoria.servicos.map(([nome, descricao]) => (
                <div
                  key={nome}
                  className="flex flex-col gap-3 border-b border-[#44403A] py-5 transition hover:bg-[#1A1A1A] sm:flex-row sm:items-center sm:justify-between sm:px-4"
                >
                  <div>
                    <h3 className="font-semibold transition hover:text-[#C6A15B]">
                      {nome}
                    </h3>

                    <p className="mt-1 text-sm text-[#A39A8C]">
                      {descricao}
                    </p>
                  </div>

                  <Link
                    to="/login"
                    className="shrink-0 text-sm font-bold tracking-wider text-[#C6A15B] transition hover:text-[#DDC18A]"
                  >
                    AGENDAR →
                  </Link>
                </div>
              ))}
            </div>

          </section>
        ))}
      </main>

      {/* Rodapé */}
      <footer className="border-t border-[#44403A] px-6 py-6 text-center text-sm text-[#A39A8C]">
        © 2026 BARBER CLUB - Todos os direitos reservados.
      </footer>

    </div>
  );
}
