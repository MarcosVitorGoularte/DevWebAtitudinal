import type { Estudante } from "@/types/domain";
import { MOCK_ESTUDANTES } from "./students";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function listEstudante(): Promise<Estudante[]> {
  await delay(750);
  return [...MOCK_ESTUDANTES];
}

export async function getEstudante(id: string): Promise<Estudante | null> {
  await delay(750);
  return MOCK_ESTUDANTES.find((estudante) => estudante.id === id) ?? null;
}