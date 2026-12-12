import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";
import type { Estudante, Situacao } from "@/types/domain";

type StudentRow = Database["public"]["Tables"]["estudante"]["Row"];
type UserRow = Database["public"]["Tables"]["usuario"]["Row"];

type StudentWithUser = StudentRow & {
  usuario: UserRow | null;
};

function toStudent(row: StudentWithUser): Estudante {
  const user = row.usuario;
  if (!user) {
    throw new Error(`Estudante ${row.matricula} sem usuário associado.`);
  }
  return {
    id: user.id_usuario,
    nome: user.nome,
    usuario: user.usuario,
    isAtivo: user.ativo,
    criadoEm: user.criado_em,
    atualizadoEm: user.atualizado_em,
    perfil: row.perfil as "ESTUDANTE",
    matricula: row.matricula,
    turmaId: row.id_turma,
    responsavelId: row.id_responsavel,
    situacao: row.situacao as Situacao,
  };
}

export async function listStudents(): Promise<Estudante[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("estudante")
    .select("*, usuario(*)")
    .order("matricula", { ascending: true });
  if (error) throw new Error(`Erro ao listar estudantes: ${error.message}`);
  return data.map(toStudent);
}

export async function getStudent(id: string): Promise<Estudante | null> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("estudante")
    .select("*, usuario(*)")
    .eq("id_usuario", id)
    .maybeSingle();
  if (error) throw new Error(`Erro ao buscar estudante: ${error.message}`);
  if (!data) return null;
  return toStudent(data);
}
