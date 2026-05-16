'use client';

import { useEffect } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { curriculoSchema, CurriculoFormValues } from '@/schemas/curriculoSchema';
import { createCurriculo } from '@/lib/curriculo-storage';
import { Curriculo } from '@/types/curriculo';
import { toast } from 'sonner';
import { Plus, Trash2 } from 'lucide-react';

const defaultValues: CurriculoFormValues = {
  nome: '',
  cargoDesejado: '',
  email: '',
  telefone: '',
  cpf: '',
  resumoProfissional: '',
  experienciaProfissional: [
    {
      cargoEmpresa: '',
      empresa: '',
      periodo: '',
      descricao: ''
    }
  ],
  formacaoAcademica: [
    {
      curso: '',
      instituicao: '',
      periodo: ''
    }
  ],
  habilidades: ['']
};

function normalizeNumbers(value: string) {
  return value.replace(/\D/g, '');
}

function formatCPF(value: string) {
  const digits = normalizeNumbers(value).slice(0, 11);
  return digits
    .replace(/^(\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2')
    .replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, '$1-$2');
}

function formatPhone(value: string) {
  const digits = normalizeNumbers(value).slice(0, 11);
  return digits
    .replace(/^(\d{2})(\d)/, '($1) $2')
    .replace(/^(\(\d{2}\) \d{5})(\d)/, '$1-$2')
    .replace(/^(\(\d{2}\) \d{4})(\d)/, '$1-$2');
}

export default function FormCurriculo() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors }
  } = useForm<CurriculoFormValues>({
    resolver: yupResolver(curriculoSchema),
    defaultValues
  });

  const experienciaFieldArray = useFieldArray<CurriculoFormValues, 'experienciaProfissional'>({
    name: 'experienciaProfissional',
    control
  });
  const formacaoFieldArray = useFieldArray<CurriculoFormValues, 'formacaoAcademica'>({
    name: 'formacaoAcademica',
    control
  });
  const habilidadesFieldArray = useFieldArray<any>({
    name: 'habilidades' as any,
    control: control as any
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('sistema-curriculos');
      if (stored) {
        try {
          const curriculos: Curriculo[] = JSON.parse(stored);
          if (curriculos.length === 0) {
            window.localStorage.setItem('sistema-curriculos', JSON.stringify(curriculos));
          }
        } catch {
          // ignore parse errors
        }
      }
    }
  }, []);

  function onSubmit(values: CurriculoFormValues) {
    const cleanedCurriculo: Curriculo = {
      id: crypto.randomUUID(),
      nome: values.nome,
      cargoDesejado: values.cargoDesejado,
      email: values.email,
      telefone: normalizeNumbers(values.telefone),
      cpf: normalizeNumbers(values.cpf),
      resumoProfissional: values.resumoProfissional,
      experienciaProfissional: values.experienciaProfissional,
      formacaoAcademica: values.formacaoAcademica,
      habilidades: values.habilidades.map((skill) => skill.trim()).filter(Boolean)
    };

    createCurriculo(cleanedCurriculo);
    toast.success('Currículo cadastrado com sucesso!');
    reset(defaultValues);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-card">
      <div className="grid gap-6 lg:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-900">Nome completo</span>
          <input type="text" {...register('nome')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-950" />
          {errors.nome && <p className="text-sm text-rose-600">{errors.nome.message}</p>}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-900">Cargo desejado</span>
          <input type="text" {...register('cargoDesejado')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-950" />
          {errors.cargoDesejado && <p className="text-sm text-rose-600">{errors.cargoDesejado.message}</p>}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-900">E-mail</span>
          <input type="email" {...register('email')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-950" />
          {errors.email && <p className="text-sm text-rose-600">{errors.email.message}</p>}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-900">Telefone</span>
          <input
            type="tel"
            inputMode="numeric"
            maxLength={15}
            {...register('telefone', {
              onChange: (event) => {
                event.target.value = formatPhone(event.target.value);
              }
            })}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-950"
            placeholder="(11) 98765-4321"
          />
          {errors.telefone && <p className="text-sm text-rose-600">{errors.telefone.message}</p>}
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-900">CPF</span>
          <input
            type="text"
            inputMode="numeric"
            maxLength={14}
            {...register('cpf', {
              onChange: (event) => {
                event.target.value = formatCPF(event.target.value);
              }
            })}
            className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-950"
            placeholder="000.000.000-00"
          />
          {errors.cpf && <p className="text-sm text-rose-600">{errors.cpf.message}</p>}
        </label>
      </div>

      <label className="space-y-2">
        <span className="text-sm font-semibold text-slate-900">Resumo profissional</span>
        <textarea rows={4} {...register('resumoProfissional')} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-slate-950" />
        {errors.resumoProfissional && <p className="text-sm text-rose-600">{errors.resumoProfissional.message}</p>}
      </label>

      <section className="space-y-4 rounded-3xl bg-slate-50 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">Experiências profissionais</h2>
            <p className="text-sm text-slate-600">Adicione cargos e responsabilidades usando campos dinâmicos.</p>
          </div>
          <button
            type="button"
            onClick={() => experienciaFieldArray.append({ cargoEmpresa: '', empresa: '', periodo: '', descricao: '' })}
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <Plus size={16} /> Adicionar experiência
          </button>
        </div>

        <div className="space-y-6">
          {experienciaFieldArray.fields.map((field, index) => (
            <div key={field.id} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-950">Experiência {index + 1}</h3>
                <button
                  type="button"
                  onClick={() => experienciaFieldArray.remove(index)}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-sm text-rose-700 transition hover:bg-rose-100"
                >
                  <Trash2 size={14} /> Remover
                </button>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-900">Cargo/Empresa</span>
                  <input type="text" {...register(`experienciaProfissional.${index}.cargoEmpresa` as const)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                  {errors.experienciaProfissional?.[index]?.cargoEmpresa && <p className="text-sm text-rose-600">{errors.experienciaProfissional?.[index]?.cargoEmpresa?.message}</p>}
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-900">Empresa</span>
                  <input type="text" {...register(`experienciaProfissional.${index}.empresa` as const)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                  {errors.experienciaProfissional?.[index]?.empresa && <p className="text-sm text-rose-600">{errors.experienciaProfissional?.[index]?.empresa?.message}</p>}
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-900">Período</span>
                  <input type="text" {...register(`experienciaProfissional.${index}.periodo` as const)} placeholder="MM/AAAA - MM/AAAA" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                  {errors.experienciaProfissional?.[index]?.periodo && <p className="text-sm text-rose-600">{errors.experienciaProfissional?.[index]?.periodo?.message}</p>}
                </label>
                <label className="space-y-2 lg:col-span-2">
                  <span className="text-sm font-medium text-slate-900">Descrição</span>
                  <textarea rows={3} {...register(`experienciaProfissional.${index}.descricao` as const)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                  {errors.experienciaProfissional?.[index]?.descricao && <p className="text-sm text-rose-600">{errors.experienciaProfissional?.[index]?.descricao?.message}</p>}
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-3xl bg-slate-50 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">Formação acadêmica</h2>
            <p className="text-sm text-slate-600">Adicione seus cursos e instituições.</p>
          </div>
          <button
            type="button"
            onClick={() => formacaoFieldArray.append({ curso: '', instituicao: '', periodo: '' })}
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <Plus size={16} /> Adicionar formação
          </button>
        </div>

        <div className="space-y-6">
          {formacaoFieldArray.fields.map((field, index) => (
            <div key={field.id} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-base font-semibold text-slate-950">Formação {index + 1}</h3>
                <button
                  type="button"
                  onClick={() => formacaoFieldArray.remove(index)}
                  className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-sm text-rose-700 transition hover:bg-rose-100"
                >
                  <Trash2 size={14} /> Remover
                </button>
              </div>
              <div className="grid gap-4 lg:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-900">Curso</span>
                  <input type="text" {...register(`formacaoAcademica.${index}.curso` as const)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                  {errors.formacaoAcademica?.[index]?.curso && <p className="text-sm text-rose-600">{errors.formacaoAcademica?.[index]?.curso?.message}</p>}
                </label>
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-900">Instituição</span>
                  <input type="text" {...register(`formacaoAcademica.${index}.instituicao` as const)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                  {errors.formacaoAcademica?.[index]?.instituicao && <p className="text-sm text-rose-600">{errors.formacaoAcademica?.[index]?.instituicao?.message}</p>}
                </label>
                <label className="space-y-2 lg:col-span-2">
                  <span className="text-sm font-medium text-slate-900">Período</span>
                  <input type="text" {...register(`formacaoAcademica.${index}.periodo` as const)} placeholder="MM/AAAA - MM/AAAA" className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                  {errors.formacaoAcademica?.[index]?.periodo && <p className="text-sm text-rose-600">{errors.formacaoAcademica?.[index]?.periodo?.message}</p>}
                </label>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4 rounded-3xl bg-slate-50 p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-slate-950">Habilidades</h2>
            <p className="text-sm text-slate-600">Adicione uma lista de habilidades importantes para o candidato.</p>
          </div>
          <button
            type="button"
            onClick={() => habilidadesFieldArray.append('')}
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <Plus size={16} /> Adicionar habilidade
          </button>
        </div>

        <div className="space-y-4">
          {habilidadesFieldArray.fields.map((field, index) => (
            <div key={field.id} className="flex flex-col gap-3 rounded-3xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center">
              <label className="flex-1 space-y-2">
                <span className="text-sm font-medium text-slate-900">Habilidade {index + 1}</span>
                <input type="text" {...register(`habilidades.${index}` as const)} className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-slate-950" />
                {errors.habilidades?.[index] && <p className="text-sm text-rose-600">{errors.habilidades?.[index]?.message}</p>}
              </label>
              <button
                type="button"
                onClick={() => habilidadesFieldArray.remove(index)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 transition hover:bg-rose-100"
              >
                <Trash2 size={16} /> Remover
              </button>
            </div>
          ))}
        </div>
      </section>

      <button type="submit" className="rounded-3xl bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800">
        Salvar currículo
      </button>
    </form>
  );
}
