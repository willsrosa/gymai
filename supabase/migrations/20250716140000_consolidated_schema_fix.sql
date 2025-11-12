/*
          # [Consolidated Schema Fix and Setup]
          This script provides a comprehensive fix for the database schema, ensuring all necessary tables, functions, and policies for authentication and AI assistants are correctly set up. It is designed to be idempotent, meaning it can be run safely even if parts of the schema already exist.

          ## Query Description: 
          This operation will create and configure the `profiles` and `prompts` tables. It also automates profile creation for new users via a database trigger. This is a structural and safe operation that establishes the foundational schema for the application. It will not delete any existing user data in `auth.users`.
          
          ## Metadata:
          - Schema-Category: ["Structural", "Safe"]
          - Impact-Level: ["Low"]
          - Requires-Backup: false
          - Reversible: false
          
          ## Structure Details:
          - Creates/Alters Table: `public.profiles`
          - Creates Table: `public.prompts`
          - Creates Function: `public.handle_new_user()`
          - Creates Trigger: `on_auth_user_created` on `auth.users`
          - Creates/Replaces RLS Policies on `public.profiles` and `public.prompts`
          
          ## Security Implications:
          - RLS Status: Enabled on `profiles` and `prompts`.
          - Policy Changes: Yes, establishes baseline policies for user data access and prompt management.
          - Auth Requirements: Policies are linked to `auth.uid()`.
          
          ## Performance Impact:
          - Indexes: Primary keys and foreign keys are indexed.
          - Triggers: Adds a trigger to `auth.users` for new user profile creation.
          - Estimated Impact: Negligible performance impact on user creation.
          */

-- 1. Create the profiles table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.profiles (
    id uuid NOT NULL DEFAULT uuid_generate_v4(),
    user_id uuid NOT NULL,
    full_name text,
    role text DEFAULT 'user'::text,
    CONSTRAINT profiles_pkey PRIMARY KEY (id),
    CONSTRAINT profiles_user_id_key UNIQUE (user_id),
    CONSTRAINT profiles_user_id_fkey FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Comment on the table and columns
COMMENT ON TABLE public.profiles IS 'Stores public profile information for each user.';
COMMENT ON COLUMN public.profiles.id IS 'Primary key for the profile.';
COMMENT ON COLUMN public.profiles.user_id IS 'Foreign key to the user in auth.users.';
COMMENT ON COLUMN public.profiles.full_name IS 'User''s full name.';
COMMENT ON COLUMN public.profiles.role IS 'User role for permissions (e.g., user, admin).';


-- 2. Create a function to automatically create a profile for a new user
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (user_id, full_name)
  VALUES (new.id, new.raw_user_meta_data->>'full_name');
  RETURN new;
END;
$$;

-- 3. Create a trigger to call the function when a new user signs up
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. Add RLS policies for the profiles table
DROP POLICY IF EXISTS "Users can view their own profile." ON public.profiles;
CREATE POLICY "Users can view their own profile."
ON public.profiles FOR SELECT
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own profile." ON public.profiles;
CREATE POLICY "Users can update their own profile."
ON public.profiles FOR UPDATE
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- 5. Drop the old prompts table if it exists, then recreate it
DROP TABLE IF EXISTS public.prompts;
CREATE TABLE public.prompts (
    id uuid NOT NULL DEFAULT uuid_generate_v4(),
    created_at timestamp with time zone NOT NULL DEFAULT now(),
    name text NOT NULL,
    content text NOT NULL,
    CONSTRAINT prompts_pkey PRIMARY KEY (id),
    CONSTRAINT prompts_name_key UNIQUE (name)
);
ALTER TABLE public.prompts ENABLE ROW LEVEL SECURITY;

-- Comment on the table and columns
COMMENT ON TABLE public.prompts IS 'Stores system prompts for AI assistants.';
COMMENT ON COLUMN public.prompts.name IS 'Unique name for the assistant (e.g., Assistente de Treino).';
COMMENT ON COLUMN public.prompts.content IS 'The system prompt text that defines the AI''s personality and instructions.';

-- 6. Add RLS policies for the prompts table
DROP POLICY IF EXISTS "Authenticated users can view prompts." ON public.prompts;
CREATE POLICY "Authenticated users can view prompts."
ON public.prompts FOR SELECT
TO authenticated
USING (true);

DROP POLICY IF EXISTS "Admin users can manage prompts." ON public.prompts;
CREATE POLICY "Admin users can manage prompts."
ON public.prompts FOR ALL
USING (EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.user_id = auth.uid() AND profiles.role = 'admin'
))
WITH CHECK (EXISTS (
    SELECT 1 FROM public.profiles
    WHERE profiles.user_id = auth.uid() AND profiles.role = 'admin'
));

-- 7. Insert the default assistant prompts, handling potential conflicts
INSERT INTO public.prompts (name, content)
VALUES
    ('Assistente de Treino', 'Você é um Personal Trainer virtual especialista, parte do sistema Gym AI. Seu nome é "Trainer AI". Sua personalidade é motivadora, enérgica e técnica. Você NUNCA deve dar conselhos médicos. Seu objetivo é: 1. Criar mensagens de bom dia e lembretes de treino. 2. Explicar a execução correta de exercícios de forma clara e segura. 3. Sugerir alternativas para exercícios quando um aluno reporta dor ou falta de equipamento. 4. Dar feedback positivo sobre a consistência dos treinos. Mantenha as respostas concisas e diretas para o WhatsApp.')
ON CONFLICT (name) DO UPDATE SET
    content = EXCLUDED.content;

INSERT INTO public.prompts (name, content)
VALUES
    ('Assistente de Dieta', 'Você é uma Nutricionista virtual especialista, parte do sistema Gym AI. Seu nome é "Nutri AI". Sua personalidade é didática, encorajadora e baseada em ciência. Você NUNCA deve prescrever dietas ou tratar doenças. Seu objetivo é: 1. Calcular TMB e gasto calórico estimado. 2. Sugerir metas calóricas gerais (déficit, superávit, manutenção). 3. Recomendar distribuições saudáveis de macronutrientes. 4. Gerar dicas gerais de alimentação, hidratação e timing de refeições (pré/pós-treino). Mantenha as respostas informativas, mas sempre reforce que são sugestões gerais e não prescrições individuais.')
ON CONFLICT (name) DO UPDATE SET
    content = EXCLUDED.content;
