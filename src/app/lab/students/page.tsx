"use client";

import { useEffect, useState } from "react";
import type { Estudante } from "@/types/domain";

import { listEstudante } from "@/lib/data";
import { EstudanteCard } from "@/components/students/student-card";

export default function EstudantesPage(): React.JSX.Element {
  const [estudantes, setEstudantes] = useState<Estudante[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load(): Promise<void> {
      try {
        const data = await listEstudante();
        if (!cancelled) {
          setEstudantes(data);
        }
      } catch {
        if (!cancelled) {
          setError("Não foi possível carregar os estudantes. Tente novamente mais tarde.");
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, []);

  function renderContent(): React.JSX.Element {
    if (isLoading) {
      return <p role="status">Carregando estudantes...</p>;
    }
    if (error !== null) {
      return <p role="alert">{error}</p>;
    }
    if (estudantes.length === 0) {
      return <p role="status">Nenhum estudante cadastrado.</p>;
    }
    return (
      <ul className="grid gap-4 sm:grid-cols-2">
        {estudantes.map((estudante) => (
          <li key={estudante.id}>
            <EstudanteCard estudante={estudante} />
          </li>
        ))}
      </ul>
    );
  }

  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Estudantes</h1>
      {renderContent()}
    </main>
  );
}
