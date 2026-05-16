import Link from 'next/link';
import { ArrowRight, FileText, LayoutGrid, ShieldCheck } from 'lucide-react';

export default function HomePage() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-10 shadow-card">
        <span className="inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sky-800">
          <ShieldCheck size={18} /> Projeto 2 – Gestão de Currículos
        </span>
        <div className="mt-8 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-4xl font-semibold text-slate-950 sm:text-5xl">Construa um sistema real de currículos</h1>
            <p className="mt-4 max-w-2xl text-slate-600">
              Interface responsiva em Next.js App Router com formulário dinâmico, validação, máscaras, persistência local e busca em tempo real.
            </p>
          </div>
          <Link
            href="/sistema/paginas/curriculos"
            className="inline-flex items-center justify-center rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Ver currículos <ArrowRight className="ml-2" size={18} />
          </Link>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: 'Rotas dedicadas',
            description: 'Home, lista de currículos, cadastro e detalhes com navegação clara.',
            icon: LayoutGrid,
          },
          {
            title: 'Formulário dinâmico',
            description: 'Experiência profissional, formação acadêmica e habilidades com campos repetíveis.',
            icon: FileText,
          },
          {
            title: 'Validação robusta',
            description: 'Yup valida cada campo e exibe mensagens de erro claras.',
            icon: ShieldCheck,
          },
        ].map((item) => (
          <article key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <item.icon className="h-7 w-7 text-slate-950" />
            <h2 className="mt-4 text-xl font-semibold text-slate-950">{item.title}</h2>
            <p className="mt-2 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>

      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <h2 className="text-2xl font-semibold text-slate-950">Como usar</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          <li className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <strong className="block text-slate-950">1. Cadastro</strong>
            <span className="text-slate-600">Preencha nome, cargo, e-mail, telefone, CPF e adicione experiências, formações e habilidades.</span>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <strong className="block text-slate-950">2. Validação</strong>
            <span className="text-slate-600">O formulário só aceita dados válidos e exibe feedback instantâneo.</span>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <strong className="block text-slate-950">3. Busca</strong>
            <span className="text-slate-600">Filtre currículos por nome ou cargo em tempo real.</span>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <strong className="block text-slate-950">4. Persistência</strong>
            <span className="text-slate-600">Os currículos são salvos no localStorage e permanecem entre recarregamentos.</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
