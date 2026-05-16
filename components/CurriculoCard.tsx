import Link from 'next/link';
import { Curriculo } from '@/types/curriculo';
import { ChevronRight } from 'lucide-react';

interface CurriculoCardProps {
  item: Curriculo;
}

export default function CurriculoCard({ item }: CurriculoCardProps) {
  return (
    <article className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="flex items-start justify-between gap-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-sky-600">{item.cargoDesejado}</p>
          <h3 className="mt-3 text-xl font-semibold text-slate-950">{item.nome}</h3>
          <p className="mt-2 text-slate-600">{item.resumoProfissional}</p>
        </div>
        <ChevronRight className="h-6 w-6 text-slate-400 transition group-hover:text-slate-600" />
      </div>
      <div className="mt-5 flex flex-wrap gap-3 text-sm text-slate-500">
        <span>{item.email}</span>
        <span>{item.telefone}</span>
      </div>
      <Link href={`/sistema/paginas/curriculos/${item.id}`} className="mt-6 inline-flex rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800">
        Ver detalhes
      </Link>
    </article>
  );
}
