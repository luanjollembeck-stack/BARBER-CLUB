export default function PlanosCard() {
  return (
    <section
      id="planos"
      className="bg-[#111111] px-6 py-24"
    >
      <div className="mx-auto max-w-7xl">

        {/* Título da seção */}
        <div className="mb-16 text-center">

          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">
            Assinaturas Barber Club
          </span>

          <h2 className="mt-4 text-3xl font-bold text-white md:text-5xl">
            SEU ESTILO,
            <span className="text-[#C6A15B]">
              {" "}SEMPRE EM DIA.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            Escolha seu plano e aproveite vantagens exclusivas
            para cuidar do seu visual durante todo o ano.
          </p>

        </div>

        {/* Botão de redirecionamento */}
        <div className="flex justify-center">
          <a
            href="http://localhost:5174/planos"
            className="rounded-md border border-[#C6A15B] px-8 py-3 text-sm font-semibold uppercase tracking-wider text-[#C6A15B] transition-all duration-300 hover:bg-[#C6A15B] hover:text-[#111111]"
          >
            Conhecer planos
          </a>
        </div>

      </div>
    </section>
  );
}