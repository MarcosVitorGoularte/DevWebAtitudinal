import { notFound } from "next/navigation";
import { getEstudante } from "@/lib/data";

const formatadorData = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "short",
  timeStyle: "short",
  timeZone: "America/Sao_Paulo",
});

export default async function DetalhesEstudantePage({
  params,
}: {
  params: Promise<{ studentId: string }>;
}) {
  const { studentId } = await params;
  const [student] = await Promise.all([
    getEstudante(studentId),
  ]);

  if (!student) notFound();

  return (
    <article>
      <h1 className="text-3xl font-bold text-texto">{student.nome}</h1>

      <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
        <div>
          <dt className="font-medium text-texto-suave">Matrícula</dt>
          <dd className="text-texto">{student.matricula}</dd>
        </div>
        <div>
          <dt className="font-medium text-texto-suave">Usuário</dt>
          <dd className="text-texto">{student.usuario}</dd>
        </div>
        <div>
          <dt className="font-medium text-texto-suave">Situação</dt>
          <dd className="text-texto">
            {student.situacao === "ATIVO"
              ? "Ativo"
              : student.situacao === "INATIVO"
                ? "Inativo"
                : "Transferido"}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-texto-suave">Cadastro ativo</dt>
          <dd className="text-texto">{student.isAtivo ? "Sim" : "Não"}</dd>
        </div>
        <div>
          <dt className="font-medium text-texto-suave">Turma</dt>
          <dd className="text-texto">{student.turmaId}</dd>
        </div>
        <div>
          <dt className="font-medium text-texto-suave">Responsável</dt>
          <dd className="text-texto">{student.responsavelId}</dd>
        </div>
        <div>
          <dt className="font-medium text-texto-suave">Criado em</dt>
          <dd className="text-texto">
            {formatadorData.format(new Date(student.criadoEm))}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-texto-suave">Atualizado em</dt>
          <dd className="text-texto">
            {formatadorData.format(new Date(student.atualizadoEm))}
          </dd>
        </div>
      </dl>
    </article>
  );
}