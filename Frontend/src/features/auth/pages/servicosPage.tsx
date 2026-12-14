
// import { Link, useNavigate } from "react-router-dom";

// import { useServicos } from "../hooks/use-servicos";
// import { useAgendamento } from "../hooks/use-agendamento";
// import { useAuth } from "../../auth/contexts/auth.context";

// import type { Servico } from "../types/servicos.types";

// export default function ServicosPage() {
//   const navigate = useNavigate();
//   const { session } = useAuth();

//   const {
//     selecionados,
//     adicionarServico,
//   } = useAgendamento();

//   const {
//     data: servicos = [],
//     isLoading,
//     isError,
//   } = useServicos();

//   const servicosAtivos = servicos.filter(
//     (servico) => servico.ativo
//   );

//   const ehCliente = session?.nivel_acesso === "cliente";
//   const ehBarbeiro = session?.nivel_acesso === "barbeiro";

//   const categorias = [
//     { titulo: "Cabelos", categoria: "cabelo" },
//     { titulo: "Barba", categoria: "barba" },
//     { titulo: "Química Capilar", categoria: "pintura" },
//     { titulo: "Combos", categoria: "combo" },
//   ];

//   function handleLogin(origem: string) {
//     navigate("/login", {
//       state: { from: origem },
//     });
//   }

//   function handleAdicionar(servico: Servico) {
//     if (!session) {
//       handleLogin("/servicos");
//       return;
//     }

//     if (!ehCliente) return;

//     adicionarServico(servico);
//   }

//   function handleCarrinho() {
//     if (!session) {
//       handleLogin("/agendamento");
//       return;
//     }

//     if (ehCliente) {
//       navigate("/agendamento");
//     }
//   }

//   return (
//     <div className="min-h-screen bg-[#111111] text-[#E8DFD0]">
//       <nav className="flex items-center justify-between border-b border-[#44403A] px-8 py-5">
//         <Link
//           to="/"
//           className="text-2xl font-bold tracking-widest text-[#C6A15B]"
//         >
//           BARBER CLUB
//         </Link>

//         <div className="flex items-center gap-5">
//           {ehCliente && (
//             <button
//               onClick={handleCarrinho}
//               className="text-sm font-bold text-[#C6A15B] transition hover:text-[#DDC18A]"
//             >
//               CARRINHO ({selecionados.length})
//             </button>
//           )}

//           <Link
//             to="/"
//             className="text-sm transition hover:text-[#C6A15B]"
//           >
//             Voltar ao início
//           </Link>
//         </div>
//       </nav>

//       <section className="px-6 py-16 text-center">
//         <p className="mb-3 text-sm tracking-[0.4em] text-[#C6A15B]">
//           BARBER CLUB
//         </p>

//         <h1 className="mb-4 text-4xl font-bold md:text-5xl">
//           NOSSOS SERVIÇOS
//         </h1>

//         <p className="mx-auto max-w-xl text-[#A39A8C]">
//           Cuidado, estilo e qualidade em cada detalhe.
//           Conheça todos os nossos serviços.
//         </p>
//       </section>

//       <main className="mx-auto max-w-5xl space-y-14 px-6 pb-20">
//         {isLoading && (
//           <p className="text-center text-[#A39A8C]">
//             Carregando serviços...
//           </p>
//         )}

//         {isError && (
//           <p className="text-center text-red-400">
//             Não foi possível carregar os serviços.
//           </p>
//         )}

//         {!isLoading && !isError && servicosAtivos.length === 0 && (
//           <p className="text-center text-[#A39A8C]">
//             Nenhum serviço disponível no momento.
//           </p>
//         )}

//         {!isLoading && !isError && categorias.map((categoria, index) => {
//           const servicosCategoria = servicosAtivos.filter(
//             (servico) => servico.categoria === categoria.categoria
//           );

//           if (servicosCategoria.length === 0) return null;

//           return (
//             <section key={categoria.categoria}>
//               <div className="mb-5 border-b border-[#C6A15B] pb-4">
//                 <p className="mb-2 text-xs tracking-[0.3em] text-[#C6A15B]">
//                   0{index + 1} — BARBER CLUB
//                 </p>

//                 <h2 className="text-2xl font-bold md:text-3xl">
//                   {categoria.titulo}
//                 </h2>
//               </div>

//               <div>
//                 {servicosCategoria.map((servico) => {
//                   const adicionado = selecionados.some(
//                     (item) => item.id_servico === servico.id_servico
//                   );

//                   return (
//                     <div
//                       key={servico.id_servico}
//                       className="flex flex-col gap-3 border-b border-[#44403A] py-5 transition hover:bg-[#1A1A1A] sm:flex-row sm:items-center sm:justify-between sm:px-4"
//                     >
//                       <div>
//                         <h3 className="font-semibold transition hover:text-[#C6A15B]">
//                           {servico.nome}
//                         </h3>

//                         <p className="mt-1 text-sm text-[#A39A8C]">
//                           R$ {Number(servico.preco).toFixed(2).replace(".", ",")}
//                         </p>
//                       </div>

//                       {ehCliente ? (
//                         <button
//                           onClick={() => handleAdicionar(servico)}
//                           disabled={adicionado}
//                           className="shrink-0 text-left text-sm font-bold tracking-wider text-[#C6A15B] transition hover:text-[#DDC18A] disabled:cursor-not-allowed disabled:opacity-50 sm:text-right"
//                         >
//                           {adicionado ? "ADICIONADO ✓" : "ADICIONAR +"}
//                         </button>
//                       ) : ehBarbeiro ? (
//                         <span className="text-sm text-[#A39A8C]">
//                           Exclusivo para clientes
//                         </span>
//                       ) : (
//                         <button
//                           onClick={() => handleLogin("/servicos")}
//                           className="shrink-0 text-left text-sm font-bold tracking-wider text-[#C6A15B] transition hover:text-[#DDC18A] sm:text-right"
//                         >
//                           AGENDAR →
//                         </button>
//                       )}
//                     </div>
//                   );
//                 })}
//               </div>
//             </section>
//           );
//         })}

//         {ehCliente && selecionados.length > 0 && (
//           <div className="flex justify-end">
//             <button
//               onClick={handleCarrinho}
//               className="rounded-lg bg-[#C6A15B] px-8 py-4 font-bold tracking-wider text-black transition hover:bg-[#DDC18A]"
//             >
//               VER CARRINHO ({selecionados.length})
//             </button>
//           </div>
//         )}
//       </main>

//       <footer className="border-t border-[#44403A] px-6 py-6 text-center text-sm text-[#A39A8C]">
//         © 2026 BARBER CLUB - Todos os direitos reservados.
//       </footer>
//     </div>
//   );
// }
