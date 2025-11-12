import { faker } from '@faker-js/faker/locale/pt_BR';
import { Aluno } from '../types';

const planos: Aluno['plano'][] = ['Mensal', 'Trimestral', 'Anual'];
const status: Aluno['status'][] = ['Ativo', 'Inativo'];

export const generateAlunos = (count: number): Aluno[] => {
  return Array.from({ length: count }, () => ({
    id: faker.string.uuid(),
    nome: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    avatar: faker.image.avatar(),
    status: faker.helpers.arrayElement(status),
    plano: faker.helpers.arrayElement(planos),
    data_inscricao: faker.date.past({ years: 2 }),
  }));
};
