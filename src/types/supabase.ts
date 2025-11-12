export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      alunos: {
        Row: {
          avatar_url: string | null
          created_at: string
          data_inscricao: string
          email: string
          id: string
          nome: string
          plano: Database["public"]["Enums"]["tipo_plano"] | null
          status: Database["public"]["Enums"]["status_aluno"]
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          data_inscricao?: string
          email: string
          id?: string
          nome: string
          plano?: Database["public"]["Enums"]["tipo_plano"] | null
          status?: Database["public"]["Enums"]["status_aluno"]
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          data_inscricao?: string
          email?: string
          id?: string
          nome?: string
          plano?: Database["public"]["Enums"]["tipo_plano"] | null
          status?: Database["public"]["Enums"]["status_aluno"]
        }
        Relationships: []
      }
      exercicios: {
        Row: {
          created_at: string
          descricao: string | null
          equipamento: string | null
          grupo_muscular: Database["public"]["Enums"]["grupo_muscular"] | null
          id: string
          imagem_url: string | null
          nivel_dificuldade:
            | Database["public"]["Enums"]["nivel_dificuldade"]
            | null
          nome: string
          video_url: string | null
        }
        Insert: {
          created_at?: string
          descricao?: string | null
          equipamento?: string | null
          grupo_muscular?: Database["public"]["Enums"]["grupo_muscular"] | null
          id?: string
          imagem_url?: string | null
          nivel_dificuldade?:
            | Database["public"]["Enums"]["nivel_dificuldade"]
            | null
          nome: string
          video_url?: string | null
        }
        Update: {
          created_at?: string
          descricao?: string | null
          equipamento?: string | null
          grupo_muscular?: Database["public"]["Enums"]["grupo_muscular"] | null
          id?: string
          imagem_url?: string | null
          nivel_dificuldade?:
            | Database["public"]["Enums"]["nivel_dificuldade"]
            | null
          nome?: string
          video_url?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          full_name: string | null
          id: string
          role: string | null
          user_id: string
        }
        Insert: {
          full_name?: string | null
          id?: string
          role?: string | null
          user_id: string
        }
        Update: {
          full_name?: string | null
          id?: string
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "profiles_user_id_fkey"
            columns: ["user_id"]
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      prompts: {
        Row: {
          content: string
          created_at: string
          id: string
          name: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      grupo_muscular:
        | "Peito"
        | "Costas"
        | "Ombros"
        | "Bíceps"
        | "Tríceps"
        | "Pernas"
        | "Abdômen"
        | "Cardio"
      nivel_dificuldade: "Iniciante" | "Intermediário" | "Avançado"
      status_aluno: "Ativo" | "Inativo"
      tipo_plano: "Mensal" | "Trimestral" | "Anual"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

export type Tables<
  PublicTableNameOrOptions extends
    | keyof (Database["public"]["Tables"] & Database["public"]["Views"])
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
        Database[PublicTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? (Database[PublicTableNameOrOptions["schema"]]["Tables"] &
      Database[PublicTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : PublicTableNameOrOptions extends keyof (Database["public"]["Tables"] &
        Database["public"]["Views"])
    ? (Database["public"]["Tables"] &
        Database["public"]["Views"])[PublicTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  PublicTableNameOrOptions extends
    | keyof Database["public"]["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : PublicTableNameOrOptions extends keyof Database["public"]["Tables"]
    ? Database["public"]["Tables"][PublicTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  PublicTableNameOrOptions extends
    | keyof Database["public"]["Tables"]
    | { schema: keyof Database },
  TableName extends PublicTableNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = PublicTableNameOrOptions extends { schema: keyof Database }
  ? Database[PublicTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : PublicTableNameOrOptions extends keyof Database["public"]["Tables"]
    ? Database["public"]["Tables"][PublicTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  PublicEnumNameOrOptions extends
    | keyof Database["public"]["Enums"]
    | { schema: keyof Database },
  EnumName extends PublicEnumNameOrOptions extends { schema: keyof Database }
    ? keyof Database[PublicEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = PublicEnumNameOrOptions extends { schema: keyof Database }
  ? Database[PublicEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : PublicEnumNameOrOptions extends keyof Database["public"]["Enums"]
    ? Database["public"]["Enums"][PublicEnumNameOrOptions]
    : never
