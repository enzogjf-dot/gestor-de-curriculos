import Link from 'next/link';

export default function Nav() {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
      <Link href="/sistema/paginas/curriculos" className="rounded-full px-4 py-2 transition hover:bg-slate-100">
        Lista
      </Link>
      <Link href="/sistema/paginas/curriculos/novo" className="rounded-full px-4 py-2 transition hover:bg-slate-100">
        Novo currículo
      </Link>
    </div>
  );
}
