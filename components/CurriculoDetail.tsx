'use client';

import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { Curriculo } from '@/types/curriculo';
import { getCurriculoById } from '@/lib/curriculo-storage';

interface CurriculoDetailProps {
  id: string;
}

export default function CurriculoDetail({ id }: CurriculoDetailProps) {
  const [curriculo, setCurriculo] = useState<Curriculo | undefined>(undefined);

  useEffect(() => {
    setCurriculo(getCurriculoById(id));
  }, [id]);

  if (!curriculo) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <p className="text-slate-600">Currículo não encontrado ou ainda não foi cadastrado.</p>
        <Link href="/sistema/paginas/curriculos" className="mt-4 inline-flex items-center gap-2 text-slate-950 hover:text-slate-700">
          <ArrowLeft size={18} /> Voltar à lista
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-sm font-semibold text-sky-700">{curriculo.cargoDesejado}</span>
            <h1 className="mt-4 text-3xl font-semibold text-slate-950">{curriculo.nome}</h1>
          </div>
          <Link href="/sistema/paginas/curriculos" className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100">
            <ArrowLeft size={18} /> Voltar
          </Link>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">E-mail</p>
            <p className="mt-2 text-slate-950">{curriculo.email}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-sm text-slate-500">Telefone</p>
            <p className="mt-2 text-slate-950">{curriculo.telefone}</p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          <section>
            <h2 className="text-xl font-semibold text-slate-950">Resumo profissional</h2>
            <p className="mt-3 text-slate-600">{curriculo.resumoProfissional}</p>
          </section>

          <section className="grid gap-4 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-semibold text-slate-950">Experiência profissional</h3>
              <div className="mt-4 space-y-4">
                {curriculo.experienciaProfissional.map((item, index) => (
                  <div key={index} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-950">{item.cargoEmpresa} · {item.empresa}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.periodo}</p>
                    <p className="mt-3 text-slate-600">{item.descricao}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-slate-950">Formação acadêmica</h3>
              <div className="mt-4 space-y-4">
                {curriculo.formacaoAcademica.map((item, index) => (
                  <div key={index} className="rounded-3xl bg-slate-50 p-5">
                    <p className="font-semibold text-slate-950">{item.curso}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.instituicao}</p>
                    <p className="mt-3 text-slate-600">{item.periodo}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-lg font-semibold text-slate-950">Habilidades</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {curriculo.habilidades.map((skill) => (
                <span key={skill} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
