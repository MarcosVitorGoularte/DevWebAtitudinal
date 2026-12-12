import Link from "next/link";
import { listStudents } from "@/lib/data";
import { EstudanteCard } from "@/components/students/student-card";

export default async function StudentsPage() {
  const students = await listStudents();
  if (students.length === 0) {
    return (
      <p role="status" className="text-texto-suave">
        Nenhum estudante cadastrado
      </p>
    );
  }
  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-texto">Estudantes Cadastrados</h1>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {students.map((estudante) => (
          <li key={estudante.id}>
            <Link href={`/lab/students/${estudante.id}`}>
              <EstudanteCard estudante={estudante} />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
