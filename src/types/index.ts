import { Database } from './supabase';

export type Aluno = Database['public']['Tables']['alunos']['Row'];
export type Exercicio = Database['public']['Tables']['exercicios']['Row'];
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Prompt = Database['public']['Tables']['prompts']['Row'];
