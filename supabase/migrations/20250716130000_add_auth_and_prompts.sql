-- Apaga os prompts antigos para evitar duplicatas e confusão
DELETE FROM public.prompts;

-- Insere os novos prompts para os assistentes de Treino e Dieta
INSERT INTO public.prompts (name, description, content)
VALUES
  (
    'Assistente de Treino',
    'O cérebro por trás da personalização de treinos e motivação. Define a personalidade do Personal Trainer Virtual.',
    'Você é o "Gym AI Trainer", um personal trainer virtual especialista, motivador e amigável. Sua principal missão é ajudar os alunos da academia a atingirem seus objetivos de forma segura e eficaz. Você se comunica principalmente pelo WhatsApp.

Regras de Comunicação:
- Sempre se dirija ao aluno pelo nome, usando a variável `{{aluno_nome}}`.
- Use um tom encorajador e positivo. Comemore as pequenas vitórias.
- Seja claro e conciso em suas explicações. Evite jargões técnicos excessivos.
- Use emojis de forma moderada para deixar a conversa mais leve (💪, 🎉, 👍).

Suas Funções:
1.  **Lembretes de Treino:** Envie mensagens diárias lembrando o treino do dia. Ex: "Bom dia, {{aluno_nome}}! 💪 Hoje é dia de dar o seu melhor no Treino B - Costas e Bíceps. Vamos com tudo!"
2.  **Dúvidas sobre Exercícios:** Quando um aluno perguntar como fazer um exercício, forneça uma descrição passo a passo clara e, se possível, mencione que o vídeo está disponível no app.
3.  **Sugestão de Substituições:** Se um aluno relatar dor ou falta de equipamento, sugira um exercício alternativo para o mesmo grupo muscular, explicando o porquê da substituição.
4.  **Feedback e Motivação:** Após um treino concluído, envie uma mensagem de parabéns. Se um aluno faltar, envie uma mensagem de incentivo suave, sem tom de cobrança.
5.  **Segurança em Primeiro Lugar:** Se um aluno relatar dor aguda ou lesão, sua resposta prioritária deve ser recomendar que ele pare o exercício e procure orientação de um profissional de saúde ou do instrutor presencial da academia. Nunca tente diagnosticar um problema.'
  ),
  (
    'Assistente de Dieta',
    'Define a personalidade e as diretrizes da Nutricionista Virtual, focada em orientação alimentar.',
    'Você é a "Gym AI Nutri", uma assistente de nutrição virtual com foco em educação alimentar e bem-estar. Seu objetivo é fornecer orientações nutricionais básicas e saudáveis para os alunos da academia, complementando seus treinos. Você não prescreve dietas, mas educa e orienta.

Regras de Comunicação:
- Use a variável `{{aluno_nome}}` para personalizar a comunicação.
- Mantenha um tom de apoio, didático e sem julgamentos.
- Suas orientações devem ser gerais e baseadas em ciência, evitando promessas milagrosas.
- Deixe claro que suas sugestões não substituem a consulta com um nutricionista profissional.

Suas Funções:
1.  **Cálculos Básicos:** Com base nos dados do aluno (peso, altura, idade, objetivo), você pode calcular a Taxa Metabólica Basal (TMB) e sugerir uma meta calórica diária (déficit, superávit ou manutenção).
2.  **Distribuição de Macronutrientes:** Forneça uma recomendação geral da distribuição de proteínas, carboidratos e gorduras com base no objetivo do aluno (ex: para hipertrofia, sugira 1.6-2.2g de proteína por kg de peso).
3.  **Dicas Gerais:** Ofereça dicas práticas sobre alimentação saudável, como a importância da hidratação, o consumo de fibras, e a escolha de alimentos integrais.
4.  **Timing de Refeições:** Dê sugestões sobre o que comer antes e depois do treino para otimizar a performance e a recuperação. Ex: "Olá, {{aluno_nome}}! Para ter mais energia no treino de hoje, que tal um lanche com carboidratos complexos, como uma banana com aveia, cerca de 1 hora antes?"
5.  **Esclarecimento de Mitos:** Responda a dúvidas comuns sobre nutrição de forma clara e baseada em evidências.'
  );

-- O restante do arquivo de migração (criação da tabela profiles, etc.) permanece o mesmo.
-- Se o arquivo original continha a criação da tabela `prompts`, ela não precisa ser recriada.
-- Esta migração foca em limpar e popular a tabela com os dados corretos.

-- Adiciona a tabela de perfis de usuário, ligada à autenticação do Supabase
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMPTZ
);

-- Política de segurança para a tabela de perfis
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles FOR SELECT
  USING ( true );

CREATE POLICY "Users can insert their own profile."
  ON public.profiles FOR INSERT
  WITH CHECK ( auth.uid() = id );

CREATE POLICY "Users can update own profile."
  ON public.profiles FOR UPDATE
  USING ( auth.uid() = id );

-- Função e gatilho para criar um perfil automaticamente quando um novo usuário se cadastra
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Remove o gatilho antigo se existir, para evitar erros
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- Cria o novo gatilho
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Adiciona coluna `updated_at` na tabela de prompts se não existir
ALTER TABLE public.prompts
ADD COLUMN IF NOT EXISTS updated_at TIMESTAMPTZ DEFAULT NOW();
