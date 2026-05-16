import { Curriculo } from '@/types/curriculo';

export const initialCurriculos: Curriculo[] = [
  {
    id: '1',
    nome: 'Ana Carolina',
    cargoDesejado: 'Desenvolvedora Front-end',
    email: 'ana.carolina@example.com',
    telefone: '11987654321',
    cpf: '12345678909',
    resumoProfissional: 'Profissional de front-end com experiência em React, Next.js e interfaces responsivas.',
    experienciaProfissional: [
      {
        cargoEmpresa: 'Desenvolvedora Front-end',
        empresa: 'Agência Digital',
        periodo: '07/2022 - 02/2024',
        descricao: 'Desenvolvimento de aplicações web responsivas com React e integração com APIs REST.'
      }
    ],
    formacaoAcademica: [
      {
        curso: 'Análise e Desenvolvimento de Sistemas',
        instituicao: 'Universidade Estadual',
        periodo: '2020 - 2023'
      }
    ],
    habilidades: ['React', 'Next.js', 'Tailwind CSS']
  }
];
