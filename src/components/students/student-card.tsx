"use client";
import type { Estudante } from "@/types/domain";

const coresSituacao = {
  ATIVO: "bg-green-100 text-green-800",
  INATIVO: "bg-red-100 text-red-800",
  TRANSFERIDO: "bg-yellow-100 text-yellow-800",
};

type EstudanteCardProps = {
  estudante: Estudante;
};
export function EstudanteCard({ estudante }: EstudanteCardProps): React.JSX.Element {
  const situacao = estudante.situacao;

  return (
    <article
      aria-label={`Estudante ${estudante.nome}`}
      className="rounded border border-gray-200 bg-white p-4 shadow-sm"
    >
      <header>
        <h2 className="text-lg font-semibold text-gray-900">{estudante.nome}</h2>
      </header>
      <dl className="mt-2">
        <dt className="text-xs font-medium text-gray-500">Matrícula</dt>
        <dd className="text-sm text-gray-900">{estudante.matricula}</dd>
        <dt className="mt-2 text-xs font-medium text-gray-500">Situação</dt>
        <dd className="mt-0.5">
          <span
            className={`rounded px-2 py-0.5 text-xs ${
              coresSituacao[estudante.situacao] || "bg-gray-100 text-gray-700"
            }`}
          >
            {situacao}
          </span>
        </dd>
      </dl>
    </article>
  );
}
