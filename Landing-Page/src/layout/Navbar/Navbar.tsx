import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { name: "Início", href: "#inicio" },
    { name: "Serviços", href: "#servicos  " },
    { name: "Sobre", href: "#sobre" },
    { name: "Planos", href: "https://barber-club-h17z.vercel.app/planos" },
    { name: "Contato", href: "#contato" },
  ];

  return (
    <nav className="w-full bg-[#111111] text-white px-6 py-5">
      <div className="mx-auto flex max-w-7xl items-center justify-between">

        {/* Logo */}
        <a
          href="#inicio"
          className="text-2xl font-bold tracking-[0.2em] text-[#C6A15B]"
        >
          BARBER CLUB
        </a>

        {/* Links desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm transition-colors hover:text-[#C6A15B]"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Botões desktop */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="https://barber-club-h17z.vercel.app/login"
            className="rounded-md border border-[#C6A15B] px-5 py-2 text-sm transition-colors hover:bg-[#C6A15B] hover:text-black"
          >
            Login
          </a>

          <a
            href="https://barber-club-h17z.vercel.app/cadastro"
            className="rounded-md bg-[#C6A15B] px-5 py-2 text-sm font-semibold text-black transition-colors hover:bg-[#b18b48]"
          >
            Cadastro
          </a>
        </div>

        {/* Botão menu mobile */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <div className="mt-5 flex flex-col gap-4 border-t border-gray-700 pt-5 md:hidden">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="transition-colors hover:text-[#C6A15B]"
            >
              {link.name}
            </a>
          ))}

          {/* Botões mobile */}
          <div className="flex gap-3 pt-2">
            <a
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-md border border-[#C6A15B] py-2 text-center transition-colors hover:bg-[#C6A15B] hover:text-black"
            >
              Login
            </a>

            <a
              href="/cadastro"
              onClick={() => setMenuOpen(false)}
              className="flex-1 rounded-md bg-[#C6A15B] py-2 text-center font-semibold text-black transition-colors hover:bg-[#b18b48]"
            >
              Cadastro
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}