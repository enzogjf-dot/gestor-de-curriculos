import FormCurriculo from '@/components/FormCurriculo';
import Nav from '@/components/Nav';

export default function NovoCurriculoPage() {
  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
        <Nav />
        <div className="space-y-4">
          <h1 className="text-3xl font-semibold text-slate-950">Cadastro de currículo</h1>
          <p className="text-slate-600">Preencha os campos abaixo para cadastrar um novo currículo. Use a validação de formulário para garantir dados corretos.</p>
        </div>
      </div>
      <FormCurriculo />
    </section>
  );
}
