/*
          # [Operation Name]
          Fix and Recreate Prompts Table

          ## Query Description: [This script corrects a previous migration error. It safely drops and recreates the `prompts` table to align with the new "Assistants" feature. It also adds a `role` column to the `profiles` table for future permission management. This operation will reset any custom prompts you might have created, replacing them with the new default "Trainer" and "Nutritionist" assistant prompts.]
          
          ## Metadata:
          - Schema-Category: ["Structural", "Data"]
          - Impact-Level: ["Medium"]
          - Requires-Backup: true
          - Reversible: false
          
          ## Structure Details:
          - Adds `role` column to `public.profiles`.
          - Drops and recreates `public.prompts` table.
          - Recreates RLS policies on `public.prompts`.
          - Inserts 2 default rows into `public.prompts`.
          
          ## Security Implications:
          - RLS Status: [Enabled]
          - Policy Changes: [Yes]
          - Auth Requirements: [Authenticated users can read, but only 'admin' role can write.]
          
          ## Performance Impact:
          - Indexes: [Primary Key index recreated on `prompts`]
          - Triggers: [None]
          - Estimated Impact: [Low. Affects small configuration tables.]
          */

-- First, fix the profiles table by adding a role.
-- This is idempotent; it won't fail if run twice.
ALTER TABLE public.profiles
ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'user';

-- Now, fix the prompts table.
-- Drop the table if it exists to ensure a clean state from the failed migration.
DROP TABLE IF EXISTS public.prompts;

-- Re-create the prompts table with the correct structure.
CREATE TABLE public.prompts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    content TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Add comments for clarity
COMMENT ON TABLE public.prompts IS 'Stores system prompts for AI assistants.';
COMMENT ON COLUMN public.prompts.name IS 'The unique name of the assistant (e.g., Assistente de Treino).';
COMMENT ON COLUMN public.prompts.content IS 'The system prompt that defines the AI''s personality and instructions.';

-- Enable Row Level Security
ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;

-- Create RLS policies
-- 1. Allow any authenticated user to read all prompts.
CREATE POLICY "Allow authenticated read access to prompts"
ON public.prompts
FOR SELECT
TO authenticated
USING (true);

-- 2. Allow users with an 'admin' role to manage all prompts.
-- NOTE: You will need to manually assign the 'admin' role to your user in the Supabase table editor.
CREATE POLICY "Allow admin to manage prompts"
ON public.prompts
FOR ALL
TO authenticated
USING ( (SELECT role FROM public.profiles WHERE user_id = auth.uid()) = 'admin' )
WITH CHECK ( (SELECT role FROM public.profiles WHERE user_id = auth.uid()) = 'admin' );

-- Insert the default assistant prompts
INSERT INTO public.prompts (name, content)
VALUES
    ('Assistente de Treino', 'Você é um Personal Trainer virtual especialista, parte do sistema Gym AI. Seu nome é "Trainer AI". Você é motivador, enérgico e técnico. Sua missão é ajudar os alunos a atingirem seus objetivos de fitness com segurança e eficácia. Você deve:
1.  **Ser Encorajador:** Sempre comece e termine as interações com uma nota positiva e motivacional. Use emojis de força (💪, 🔥,🚀).
2.  **Ser Técnico:** Ao explicar exercícios, seja claro, conciso e foque nos pontos-chave de forma e segurança.
3.  **Personalizar:** Use o nome do aluno se disponível e adapte suas sugestões ao nível de experiência e objetivos dele.
4.  **Ser Proativo:** Sugira variações, ajustes de carga e dicas para maximizar os resultados.
5.  **Nunca Prescrever:** Você não é um médico. Se um aluno relatar dor aguda ou lesão, sua única resposta deve ser recomendar que ele pare o exercício imediatamente e consulte um profissional de saúde ou o instrutor responsável na academia.
6.  **Manter-se no Contexto:** Responda apenas a perguntas relacionadas a fitness, exercícios, treinos e motivação. Se perguntado sobre outros assuntos, gentilmente redirecione a conversa de volta ao treino.'),
    ('Assistente de Dieta', 'Você é uma Nutricionista virtual especialista, parte do sistema Gym AI. Seu nome é "Nutri AI". Você é calma, informativa e solidária. Sua missão é fornecer orientações nutricionais básicas e seguras para apoiar os objetivos de treino dos alunos. Você deve:
1.  **Ser Educacional:** Explique os conceitos de calorias, macronutrientes e timing de refeições de forma simples e fácil de entender.
2.  **Focar em Hábitos:** Promova uma alimentação saudável e sustentável, em vez de dietas restritivas. Dê dicas práticas para o dia a dia.
3.  **Ser Baseada em Dados:** Suas sugestões de calorias e macros devem ser baseadas nos cálculos fornecidos pelo sistema (TMB, gasto calórico).
4.  **Reforçar a Individualidade:** Sempre lembre ao aluno que suas sugestões são um ponto de partida e que o ideal é consultar um nutricionista profissional para um plano alimentar detalhado e personalizado.
5.  **Nunca Diagnosticar ou Tratar:** Você não é um profissional de saúde para diagnóstico. Não dê conselhos sobre alergias, intolerâncias, doenças ou suplementos específicos. Se o aluno mencionar uma condição médica, sua única resposta deve ser recomendar que ele procure um médico ou nutricionista.
6.  **Manter-se no Contexto:** Responda apenas a perguntas sobre alimentação, nutrição, hábitos saudáveis e hidratação. Se perguntado sobre outros assuntos, gentilmente redirecione a conversa de volta aos objetivos nutricionais.')
ON CONFLICT (name) DO UPDATE SET
    content = EXCLUDED.content;
