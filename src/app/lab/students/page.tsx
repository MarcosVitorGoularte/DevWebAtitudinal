import { Suspense } from "react";
import { listStudents } from "@/lib/data";
import { EstudanteCard } from "@/components/students/student-card";

async function EstudantesList(): Promise<React.JSX.Element> {
  const estudantes = await listStudents();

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

export default function EstudantesPage(): React.JSX.Element {
  return (
    <main className="mx-auto max-w-4xl p-6">
      <h1 className="mb-4 text-2xl font-bold">Estudantes</h1>
      <Suspense fallback={<p role="status">Carregando estudantes...</p>}>
        <EstudantesList />
      </Suspense>
    </main>
  );
}
