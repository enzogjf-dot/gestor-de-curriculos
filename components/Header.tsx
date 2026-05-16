import Link from 'next/link';

export default function Header() {
  return (
    <header className="border-b border-slate-200 bg-white/90 backdrop-blur-xl">
      <div className="container mx-auto flex flex-wrap items-center justify-between gap-4 px-4 py-4">
        <Link href="/" className="text-xl font-semibold text-slate-950">
          Sistema de Currículos
        </Link>
        <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
          <Link href="/" className="rounded-full px-4 py-2 transition hover:bg-slate-100">
            Home
          </Link>
          <Link href="/sistema/paginas/curriculos" className="rounded-full px-4 py-2 transition hover:bg-slate-100">
            Lista
          </Link>
          <Link href="/sistema/paginas/curriculos/novo" className="rounded-full bg-slate-950 px-4 py-2 text-white transition hover:bg-slate-800">
            Cadastrar
          </Link>
        </nav>
      </div>
    </header>
  );
}
