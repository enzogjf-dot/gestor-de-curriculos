import * as yup from 'yup';

export interface CurriculoFormValues {
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
  experienciaProfissional: Array<{ cargoEmpresa: string; empresa: string; periodo: string; descricao: string }>;
  formacaoAcademica: Array<{ curso: string; instituicao: string; periodo: string }>;
  habilidades: string[];
}

const experienciaSchema = yup.object({
  cargoEmpresa: yup.string().required('Cargo/empresa é obrigatório'),
  empresa: yup.string().required('Nome da empresa é obrigatório'),
  periodo: yup.string().required('Período é obrigatório'),
  descricao: yup.string().required('Descrição da experiência é obrigatória'),
});

const formacaoSchema = yup.object({
  curso: yup.string().required('Curso é obrigatório'),
  instituicao: yup.string().required('Instituição é obrigatória'),
  periodo: yup.string().required('Período é obrigatório'),
});

export const curriculoSchema = yup.object({
  nome: yup.string().required('Nome é obrigatório'),
  cargoDesejado: yup.string().required('Cargo desejado é obrigatório'),
  email: yup.string().email('E-mail inválido').required('E-mail é obrigatório'),
  telefone: yup
    .string()
    .transform((value) => String(value).replace(/\D/g, ''))
    .matches(/^[0-9]{10,11}$/, 'Telefone deve conter 10 ou 11 dígitos')
    .required('Telefone é obrigatório'),
  cpf: yup
    .string()
    .transform((value) => String(value).replace(/\D/g, ''))
    .matches(/^[0-9]{11}$/, 'CPF deve conter 11 dígitos')
    .required('CPF é obrigatório'),
  resumoProfissional: yup.string().min(20, 'Resumo muito curto').required('Resumo é obrigatório'),
  experienciaProfissional: yup.array().of(experienciaSchema).min(1, 'Adicione ao menos uma experiência profissional').required(),
  formacaoAcademica: yup.array().of(formacaoSchema).min(1, 'Adicione ao menos uma formação acadêmica').required(),
  habilidades: yup.array().of(yup.string().required('Habilidade é obrigatória')).min(1, 'Adicione ao menos uma habilidade').required(),
});
