export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never;
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      graphql: {
        Args: { extensions?: Json; operationName?: string; query?: string; variables?: Json };
        Returns: Json;
      };
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
  public: {
    Tables: {
      atitude: {
        Row: {
          arquivado_em: string | null;
          atualizado_em: string;
          criado_em: string;
          id_atitude: string;
          nome: string;
        };
        ComputedFields: never;
        Insert: {
          arquivado_em?: string | null;
          atualizado_em?: string;
          criado_em?: string;
          id_atitude?: string;
          nome: string;
        };
        Update: {
          arquivado_em?: string | null;
          atualizado_em?: string;
          criado_em?: string;
          id_atitude?: string;
          nome?: string;
        };
        Relationships: [];
      };
      autoavaliacao: {
        Row: {
          atualizado_em: string;
          criado_em: string;
          data: string;
          id_autoavaliacao: string;
          id_estudante: string;
          id_etapa: string;
          id_turma: string;
          texto: string | null;
        };
        ComputedFields: never;
        Insert: {
          atualizado_em?: string;
          criado_em?: string;
          data: string;
          id_autoavaliacao?: string;
          id_estudante: string;
          id_etapa: string;
          id_turma: string;
          texto?: string | null;
        };
        Update: {
          atualizado_em?: string;
          criado_em?: string;
          data?: string;
          id_autoavaliacao?: string;
          id_estudante?: string;
          id_etapa?: string;
          id_turma?: string;
          texto?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "autoavaliacao_id_estudante_fkey";
            columns: ["id_estudante"];
            isOneToOne: false;
            referencedRelation: "estudante";
            referencedColumns: ["id_usuario"];
          },
          {
            foreignKeyName: "autoavaliacao_id_etapa_fkey";
            columns: ["id_etapa"];
            isOneToOne: false;
            referencedRelation: "etapa";
            referencedColumns: ["id_etapa"];
          },
          {
            foreignKeyName: "autoavaliacao_id_turma_fkey";
            columns: ["id_turma"];
            isOneToOne: false;
            referencedRelation: "turma";
            referencedColumns: ["id_turma"];
          },
        ];
      };
      avaliacao: {
        Row: {
          atualizado_em: string;
          criado_em: string;
          data: string;
          id_avaliacao: string;
          id_estudante: string;
          id_etapa: string;
          id_professor: string;
          id_turma: string;
          observacao: string | null;
        };
        ComputedFields: never;
        Insert: {
          atualizado_em?: string;
          criado_em?: string;
          data: string;
          id_avaliacao?: string;
          id_estudante: string;
          id_etapa: string;
          id_professor: string;
          id_turma: string;
          observacao?: string | null;
        };
        Update: {
          atualizado_em?: string;
          criado_em?: string;
          data?: string;
          id_avaliacao?: string;
          id_estudante?: string;
          id_etapa?: string;
          id_professor?: string;
          id_turma?: string;
          observacao?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "avaliacao_id_estudante_fkey";
            columns: ["id_estudante"];
            isOneToOne: false;
            referencedRelation: "estudante";
            referencedColumns: ["id_usuario"];
          },
          {
            foreignKeyName: "avaliacao_id_etapa_fkey";
            columns: ["id_etapa"];
            isOneToOne: false;
            referencedRelation: "etapa";
            referencedColumns: ["id_etapa"];
          },
          {
            foreignKeyName: "avaliacao_id_professor_id_turma_fkey";
            columns: ["id_professor", "id_turma"];
            isOneToOne: false;
            referencedRelation: "professor_turma";
            referencedColumns: ["id_professor", "id_turma"];
          },
        ];
      };
      coordenador: {
        Row: {
          id_usuario: string;
          perfil: string;
        };
        ComputedFields: never;
        Insert: {
          id_usuario: string;
          perfil?: string;
        };
        Update: {
          id_usuario?: string;
          perfil?: string;
        };
        Relationships: [
          {
            foreignKeyName: "coordenador_id_usuario_perfil_fkey";
            columns: ["id_usuario", "perfil"];
            isOneToOne: false;
            referencedRelation: "usuario";
            referencedColumns: ["id_usuario", "perfil"];
          },
        ];
      };
      criterio: {
        Row: {
          arquivado_em: string | null;
          atualizado_em: string;
          criado_em: string;
          id_coordenador: string;
          id_criterio: string;
          nome: string;
        };
        ComputedFields: never;
        Insert: {
          arquivado_em?: string | null;
          atualizado_em?: string;
          criado_em?: string;
          id_coordenador: string;
          id_criterio?: string;
          nome: string;
        };
        Update: {
          arquivado_em?: string | null;
          atualizado_em?: string;
          criado_em?: string;
          id_coordenador?: string;
          id_criterio?: string;
          nome?: string;
        };
        Relationships: [
          {
            foreignKeyName: "criterio_id_coordenador_fkey";
            columns: ["id_coordenador"];
            isOneToOne: false;
            referencedRelation: "coordenador";
            referencedColumns: ["id_usuario"];
          },
        ];
      };
      criterio_atitude: {
        Row: {
          criado_em: string;
          id_atitude: string;
          id_criterio: string;
        };
        ComputedFields: never;
        Insert: {
          criado_em?: string;
          id_atitude: string;
          id_criterio: string;
        };
        Update: {
          criado_em?: string;
          id_atitude?: string;
          id_criterio?: string;
        };
        Relationships: [
          {
            foreignKeyName: "criterio_atitude_id_atitude_fkey";
            columns: ["id_atitude"];
            isOneToOne: false;
            referencedRelation: "atitude";
            referencedColumns: ["id_atitude"];
          },
          {
            foreignKeyName: "criterio_atitude_id_criterio_fkey";
            columns: ["id_criterio"];
            isOneToOne: false;
            referencedRelation: "criterio";
            referencedColumns: ["id_criterio"];
          },
        ];
      };
      estudante: {
        Row: {
          id_responsavel: string;
          id_turma: string;
          id_usuario: string;
          matricula: number;
          perfil: string;
          situacao: string;
        };
        ComputedFields: never;
        Insert: {
          id_responsavel: string;
          id_turma: string;
          id_usuario: string;
          matricula: number;
          perfil?: string;
          situacao?: string;
        };
        Update: {
          id_responsavel?: string;
          id_turma?: string;
          id_usuario?: string;
          matricula?: number;
          perfil?: string;
          situacao?: string;
        };
        Relationships: [
          {
            foreignKeyName: "estudante_id_responsavel_fkey";
            columns: ["id_responsavel"];
            isOneToOne: false;
            referencedRelation: "responsavel";
            referencedColumns: ["id_usuario"];
          },
          {
            foreignKeyName: "estudante_id_turma_fkey";
            columns: ["id_turma"];
            isOneToOne: false;
            referencedRelation: "turma";
            referencedColumns: ["id_turma"];
          },
          {
            foreignKeyName: "estudante_id_usuario_perfil_fkey";
            columns: ["id_usuario", "perfil"];
            isOneToOne: false;
            referencedRelation: "usuario";
            referencedColumns: ["id_usuario", "perfil"];
          },
        ];
      };
      etapa: {
        Row: {
          atualizado_em: string;
          criado_em: string;
          id_etapa: string;
          inicio: string;
          nome: string;
          termino: string;
        };
        ComputedFields: never;
        Insert: {
          atualizado_em?: string;
          criado_em?: string;
          id_etapa?: string;
          inicio: string;
          nome: string;
          termino: string;
        };
        Update: {
          atualizado_em?: string;
          criado_em?: string;
          id_etapa?: string;
          inicio?: string;
          nome?: string;
          termino?: string;
        };
        Relationships: [];
      };
      nota_autoavaliacao: {
        Row: {
          criado_em: string;
          id_autoavaliacao: string;
          id_criterio: string;
          valor: number;
        };
        ComputedFields: never;
        Insert: {
          criado_em?: string;
          id_autoavaliacao: string;
          id_criterio: string;
          valor: number;
        };
        Update: {
          criado_em?: string;
          id_autoavaliacao?: string;
          id_criterio?: string;
          valor?: number;
        };
        Relationships: [
          {
            foreignKeyName: "nota_autoavaliacao_id_autoavaliacao_fkey";
            columns: ["id_autoavaliacao"];
            isOneToOne: false;
            referencedRelation: "autoavaliacao";
            referencedColumns: ["id_autoavaliacao"];
          },
          {
            foreignKeyName: "nota_autoavaliacao_id_criterio_fkey";
            columns: ["id_criterio"];
            isOneToOne: false;
            referencedRelation: "criterio";
            referencedColumns: ["id_criterio"];
          },
        ];
      };
      nota_avaliacao: {
        Row: {
          criado_em: string;
          id_avaliacao: string;
          id_criterio: string;
          valor: number;
        };
        ComputedFields: never;
        Insert: {
          criado_em?: string;
          id_avaliacao: string;
          id_criterio: string;
          valor: number;
        };
        Update: {
          criado_em?: string;
          id_avaliacao?: string;
          id_criterio?: string;
          valor?: number;
        };
        Relationships: [
          {
            foreignKeyName: "nota_avaliacao_id_avaliacao_fkey";
            columns: ["id_avaliacao"];
            isOneToOne: false;
            referencedRelation: "avaliacao";
            referencedColumns: ["id_avaliacao"];
          },
          {
            foreignKeyName: "nota_avaliacao_id_criterio_fkey";
            columns: ["id_criterio"];
            isOneToOne: false;
            referencedRelation: "criterio";
            referencedColumns: ["id_criterio"];
          },
        ];
      };
      professor: {
        Row: {
          especialidade: string;
          id_usuario: string;
          perfil: string;
        };
        ComputedFields: never;
        Insert: {
          especialidade: string;
          id_usuario: string;
          perfil?: string;
        };
        Update: {
          especialidade?: string;
          id_usuario?: string;
          perfil?: string;
        };
        Relationships: [
          {
            foreignKeyName: "professor_id_usuario_perfil_fkey";
            columns: ["id_usuario", "perfil"];
            isOneToOne: false;
            referencedRelation: "usuario";
            referencedColumns: ["id_usuario", "perfil"];
          },
        ];
      };
      professor_turma: {
        Row: {
          criado_em: string;
          id_professor: string;
          id_turma: string;
        };
        ComputedFields: never;
        Insert: {
          criado_em?: string;
          id_professor: string;
          id_turma: string;
        };
        Update: {
          criado_em?: string;
          id_professor?: string;
          id_turma?: string;
        };
        Relationships: [
          {
            foreignKeyName: "professor_turma_id_professor_fkey";
            columns: ["id_professor"];
            isOneToOne: false;
            referencedRelation: "professor";
            referencedColumns: ["id_usuario"];
          },
          {
            foreignKeyName: "professor_turma_id_turma_fkey";
            columns: ["id_turma"];
            isOneToOne: false;
            referencedRelation: "turma";
            referencedColumns: ["id_turma"];
          },
        ];
      };
      responsavel: {
        Row: {
          id_usuario: string;
          perfil: string;
          telefone: string;
        };
        ComputedFields: never;
        Insert: {
          id_usuario: string;
          perfil?: string;
          telefone: string;
        };
        Update: {
          id_usuario?: string;
          perfil?: string;
          telefone?: string;
        };
        Relationships: [
          {
            foreignKeyName: "responsavel_id_usuario_perfil_fkey";
            columns: ["id_usuario", "perfil"];
            isOneToOne: false;
            referencedRelation: "usuario";
            referencedColumns: ["id_usuario", "perfil"];
          },
        ];
      };
      turma: {
        Row: {
          ano_letivo: number;
          arquivado_em: string | null;
          atualizado_em: string;
          criado_em: string;
          id_turma: string;
          nome: string;
          serie: string;
          turno: string;
        };
        ComputedFields: never;
        Insert: {
          ano_letivo: number;
          arquivado_em?: string | null;
          atualizado_em?: string;
          criado_em?: string;
          id_turma?: string;
          nome: string;
          serie: string;
          turno: string;
        };
        Update: {
          ano_letivo?: number;
          arquivado_em?: string | null;
          atualizado_em?: string;
          criado_em?: string;
          id_turma?: string;
          nome?: string;
          serie?: string;
          turno?: string;
        };
        Relationships: [];
      };
      usuario: {
        Row: {
          ativo: boolean;
          atualizado_em: string;
          criado_em: string;
          id_usuario: string;
          nome: string;
          perfil: string;
          senha: string;
          usuario: string;
        };
        ComputedFields: never;
        Insert: {
          ativo?: boolean;
          atualizado_em?: string;
          criado_em?: string;
          id_usuario?: string;
          nome: string;
          perfil: string;
          senha: string;
          usuario: string;
        };
        Update: {
          ativo?: boolean;
          atualizado_em?: string;
          criado_em?: string;
          id_usuario?: string;
          nome?: string;
          perfil?: string;
          senha?: string;
          usuario?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema["CompositeTypes"] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const;
