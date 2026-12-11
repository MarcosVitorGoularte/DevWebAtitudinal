import type { Estudante } from "@/types/domain";
import { MOCK_ESTUDANTES } from "./students";
import { createClient } from "../supabase/client";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function listEstudante(): Promise<Estudante[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw new Error(error.message);
  return data;
}

export async function getEstudante(id: string): Promise<Estudante | null> {
  await delay(750);
  return MOCK_ESTUDANTES.find((estudante) => estudante.id === id) ?? null;
}
