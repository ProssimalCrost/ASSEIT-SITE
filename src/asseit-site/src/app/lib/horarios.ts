// Dados das tabelas de horários (Natação e Hidroginástica).
export type TurmaNatacao = { faixa: string; nivel: string; horario: string; turma: string; dias: string };
export type TurmaHidro = { turma: string; horario: string; codigo: string; dias: string };

export const natacao: TurmaNatacao[] = [
  {
    "faixa": "04 e 05 anos",
    "nivel": "KIDS 1",
    "horario": "09:00 às 09:40",
    "turma": "1",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "04 e 05 anos",
    "nivel": "KIDS 1",
    "horario": "09:50 às 10:30",
    "turma": "2",
    "dias": "terça e quinta"
  },
  {
    "faixa": "04 e 05 anos",
    "nivel": "KIDS 1",
    "horario": "14:50 às 15:30",
    "turma": "3",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "06 e 07 anos",
    "nivel": "Nível 1",
    "horario": "09:00 às 09:45",
    "turma": "18",
    "dias": "terça e quinta"
  },
  {
    "faixa": "06 e 07 anos",
    "nivel": "Nível 1",
    "horario": "09:50 às 10:35",
    "turma": "5",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "06 e 07 anos",
    "nivel": "Nível 1",
    "horario": "14:00 às 14:45",
    "turma": "6",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "06 e 07 anos",
    "nivel": "Nível 1",
    "horario": "14:50 às 15:35",
    "turma": "8",
    "dias": "terça e quinta"
  },
  {
    "faixa": "06 e 07 anos",
    "nivel": "Nível 2",
    "horario": "09:50 às 10:35",
    "turma": "7",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "08 a 10 anos",
    "nivel": "Nível 1",
    "horario": "09:00 às 09:45",
    "turma": "11",
    "dias": "terça e quinta"
  },
  {
    "faixa": "08 a 10 anos",
    "nivel": "Nível 1",
    "horario": "14:00 às 14:45",
    "turma": "13",
    "dias": "terça e quinta"
  },
  {
    "faixa": "08 a 10 anos",
    "nivel": "Nível 1",
    "horario": "14:50 às 15:35",
    "turma": "19",
    "dias": "terça e quinta"
  },
  {
    "faixa": "08 a 10 anos",
    "nivel": "Nível 1",
    "horario": "16:00 às 16:45",
    "turma": "10",
    "dias": "terça e quinta"
  },
  {
    "faixa": "08 a 10 anos",
    "nivel": "Nível 2",
    "horario": "09:00 às 09:45",
    "turma": "12",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "08 a 10 anos",
    "nivel": "Nível 2",
    "horario": "16:00 às 16:45",
    "turma": "4",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 1",
    "horario": "07:00 às 07:45",
    "turma": "22",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 1",
    "horario": "07:50 às 08:35",
    "turma": "23",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 1",
    "horario": "09:00 às 09:45",
    "turma": "9",
    "dias": "terça e quinta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 1",
    "horario": "14:00 às 14:45",
    "turma": "15",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 1",
    "horario": "14:50 às 15:35",
    "turma": "6",
    "dias": "terça e quinta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 2",
    "horario": "07:00 às 07:45",
    "turma": "21",
    "dias": "terça e quinta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 2",
    "horario": "14:50 às 15:35",
    "turma": "16",
    "dias": "quarta e sexta"
  },
  {
    "faixa": "11 anos",
    "nivel": "Nível 2",
    "horario": "16:50 às 17:35",
    "turma": "17",
    "dias": "quarta e sexta"
  }
];

export const hidroginastica: TurmaHidro[] = [
  {
    "turma": "Hidroginástica 4x",
    "horario": "07:00 às 07:45",
    "codigo": "25",
    "dias": "terça a sexta"
  },
  {
    "turma": "Hidroginástica 4x",
    "horario": "07:50 às 08:35",
    "codigo": "26",
    "dias": "terça a sexta"
  },
  {
    "turma": "Hidroginástica 4x",
    "horario": "16:00 às 16:45",
    "codigo": "28",
    "dias": "terça a sexta"
  },
  {
    "turma": "Hidroginástica 2x",
    "horario": "07:00 às 07:45",
    "codigo": "29",
    "dias": "terça e quinta"
  },
  {
    "turma": "Hidroginástica 2x",
    "horario": "07:50 às 08:35",
    "codigo": "30",
    "dias": "terça e quinta"
  }
];
