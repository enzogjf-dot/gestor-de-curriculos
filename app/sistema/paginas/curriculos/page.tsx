'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { Search, Plus } from 'lucide-react';
import Nav from '@/components/Nav';
import CurriculoCard from '@/components/CurriculoCard';
import { Curriculo } from '@/types/curriculo';
import { getStoredCurriculos } from '@/lib/curriculo-storage';

export default function CurriculosPage() {
  const [curriculos, setCurriculos] = useState<Curriculo[]>([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setCurriculos(getStoredCurriculos());
  }, []);

  const filteredCurriculos = useMemo(
    () =>
      curriculos.filter((item) => {
        const search = query.toLowerCase();
        return item.nome.toLowerCase().includes(search) || item.cargoDesejado.toLowerCase().includes(search);
      }),
    [curriculos, query]
  );

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-950">Lista de currículos</h1>
            <p className="mt-2 text-slate-600">Filtre por nome ou cargo em tempo real e acesse cada perfil.</p>
          </div>
          <Link href="/sistema/paginas/curriculos/novo" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
            <Plus size={16} /> Novo currículo
          </Link>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <label className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              placeholder="Buscar por nome ou cargo"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="w-full rounded-full border border-slate-200 bg-slate-50 px-12 py-3 text-slate-900 outline-none transition focus:border-slate-950"
            />
          </label>
          <span className="text-sm text-slate-500">{filteredCurriculos.length} currículo(s) encontrados</span>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        {filteredCurriculos.length > 0 ? (
          filteredCurriculos.map((item) => <CurriculoCard key={item.id} item={item} />)
        ) : (
          <div className="rounded-3xl border border-slate-200 bg-white p-8 text-slate-600 shadow-card">
            Nenhum currículo encontrado. Tente outro termo de busca ou adicione um novo registro.
          </div>
        )}
      </div>
    </section>
  );
}
