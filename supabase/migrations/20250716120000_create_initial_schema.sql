/*
# [MVP Schema Setup: Alunos & Exercícios]
This migration script sets up the foundational tables for the Gym AI application, including `alunos` and `exercícios`. It also defines necessary data types (ENUMs), enables Row Level Security (RLS) for data protection, and inserts seed data to populate the application for initial use.

## Query Description: [This operation will create new tables and types in your database. It is designed to be non-destructive for existing, unrelated tables. However, it establishes the core structure for the application. It is safe to run on a new project.]

## Metadata:
- Schema-Category: "Structural"
- Impact-Level: "Medium"
- Requires-Backup: false
- Reversible: true (with a corresponding DROP script)

## Structure Details:
- **Tables Created:**
  - `public.alunos`: Stores student information.
  - `public.exercicios`: Stores the exercise library.
- **Types Created:**
  - `public.status_aluno`: Enum for student status ('Ativo', 'Inativo').
  - `public.tipo_plano`: Enum for subscription plans ('Mensal', 'Trimestral', 'Anual').
  - `public.grupo_muscular`: Enum for muscle groups.
  - `public.nivel_dificuldade`: Enum for exercise difficulty levels.

## Security Implications:
- RLS Status: Enabled on both `alunos` and `exercicios` tables.
- Policy Changes: Yes. New SELECT policies are created to allow authenticated users to read data. This is a fundamental security measure.
- Auth Requirements: Users must be authenticated to view data from these tables.

## Performance Impact:
- Indexes: Primary key indexes are automatically created. No other custom indexes are added in this migration.
- Triggers: None.
- Estimated Impact: Low. Initial setup script.
*/

-- 1. Create ENUM Types
CREATE TYPE public.status_aluno AS ENUM ('Ativo', 'Inativo');
CREATE TYPE public.tipo_plano AS ENUM ('Mensal', 'Trimestral', 'Anual');
CREATE TYPE public.grupo_muscular AS ENUM ('Peito', 'Costas', 'Ombros', 'Bíceps', 'Tríceps', 'Pernas', 'Abdômen', 'Cardio');
CREATE TYPE public.nivel_dificuldade AS ENUM ('Iniciante', 'Intermediário', 'Avançado');

-- 2. Create `alunos` table
CREATE TABLE public.alunos (
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    nome text NOT NULL,
    email text NOT NULL,
    avatar_url text,
    status public.status_aluno NOT NULL DEFAULT 'Ativo'::status_aluno,
    plano public.tipo_plano,
    data_inscricao timestamp with time zone NOT NULL DEFAULT now(),
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    CONSTRAINT alunos_pkey PRIMARY KEY (id),
    CONSTRAINT alunos_email_key UNIQUE (email)
);

-- 3. Create `exercicios` table
CREATE TABLE public.exercicios (
    id uuid NOT NULL DEFAULT gen_random_uuid(),
    nome text NOT NULL,
    descricao text,
    grupo_muscular public.grupo_muscular,
    equipamento text,
    nivel_dificuldade public.nivel_dificuldade,
    video_url text,
    imagem_url text, -- Added for card visuals
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    CONSTRAINT exercicios_pkey PRIMARY KEY (id)
);

-- 4. Enable Row Level Security (RLS)
ALTER TABLE public.alunos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.exercicios ENABLE ROW LEVEL SECURITY;

-- 5. Create RLS Policies
CREATE POLICY "Allow authenticated users to read alunos"
ON public.alunos
FOR SELECT
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated users to read exercicios"
ON public.exercicios
FOR SELECT
TO authenticated
USING (true);

-- Allow admin users (or a specific role) full access in the future
-- CREATE POLICY "Allow full access for admins" ON public.alunos FOR ALL TO service_role;
-- CREATE POLICY "Allow full access for admins" ON public.exercicios FOR ALL TO service_role;


-- 6. Seed Data
-- Insert sample students
INSERT INTO public.alunos (nome, email, avatar_url, status, plano, data_inscricao)
VALUES
('Ana Silva', 'ana.silva@example.com', 'https://i.pravatar.cc/150?u=ana.silva', 'Ativo', 'Anual', '2024-05-10 10:00:00+00'),
('Bruno Costa', 'bruno.costa@example.com', 'https://i.pravatar.cc/150?u=bruno.costa', 'Ativo', 'Mensal', '2025-01-20 11:30:00+00'),
('Carla Dias', 'carla.dias@example.com', 'https://i.pravatar.cc/150?u=carla.dias', 'Inativo', 'Trimestral', '2023-11-05 15:00:00+00'),
('Daniel Martins', 'daniel.martins@example.com', 'https://i.pravatar.cc/150?u=daniel.martins', 'Ativo', 'Anual', '2025-03-01 09:00:00+00'),
('Eduarda Ferreira', 'eduarda.ferreira@example.com', 'https://i.pravatar.cc/150?u=eduarda.ferreira', 'Ativo', 'Mensal', '2025-06-15 18:45:00+00');

-- Insert sample exercises
INSERT INTO public.exercicios (nome, grupo_muscular, equipamento, nivel_dificuldade, imagem_url)
VALUES
('Supino Reto', 'Peito', 'Barra e Halteres', 'Intermediário', 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80'),
('Agachamento Livre', 'Pernas', 'Barra', 'Avançado', 'https://images.unsplash.com/photo-1599422558359-2d8da5424f45?w=500&q=80'),
('Puxada Frontal', 'Costas', 'Máquina', 'Iniciante', 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=500&q=80'),
('Elevação Lateral', 'Ombros', 'Halteres', 'Iniciante', 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=500&q=80'),
('Rosca Direta', 'Bíceps', 'Barra', 'Intermediário', 'https://images.unsplash.com/photo-1620188526517-215299a75833?w=500&q=80'),
('Prancha Abdominal', 'Abdômen', 'Peso Corporal', 'Iniciante', 'https://images.unsplash.com/photo-1598579962292-57954898ba4e?w=500&q=80'),
('Esteira', 'Cardio', 'Máquina', 'Iniciante', 'https://images.unsplash.com/photo-1605296867304-46d5465a13f1?w=500&q=80'),
('Leg Press 45°', 'Pernas', 'Máquina', 'Intermediário', 'https://images.unsplash.com/photo-1574680178336-c127a672be76?w=500&q=80');
