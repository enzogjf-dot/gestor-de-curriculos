export interface Curriculo {
  id: string;
  nome: string;
  cargoDesejado: string;
  email: string;
  telefone: string;
  cpf: string;
  resumoProfissional: string;
  experienciaProfissional: Array<{
    cargoEmpresa: string;
    empresa: string;
    periodo: string;
    descricao: string;
  }>;
  formacaoAcademica: Array<{
    curso: string;
    instituicao: string;
    periodo: string;
  }>;
  habilidades: string[];
}
