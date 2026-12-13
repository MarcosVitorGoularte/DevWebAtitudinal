import type { Estudante } from "@/types/domain";

const coresSituacao = {
  ATIVO: "bg-sucesso-fundo text-sucesso",
  INATIVO: "bg-erro-fundo text-erro",
  TRANSFERIDO: "bg-aviso-fundo text-aviso",
};

const rotulosSituacao = {
  ATIVO: "Ativo",
  INATIVO: "Inativo",
  TRANSFERIDO: "Transferido",
};

type EstudanteCardProps = {
  estudante: Estudante;
};
export function EstudanteCard({ estudante }: EstudanteCardProps): React.JSX.Element {
  const situacao = estudante.situacao;

  return (
    <article
      aria-label={`Estudante ${estudante.nome}`}
      className="rounded border border-borda bg-superficie p-4 shadow-sm"
    >
      <header>
        <h2 className="text-lg font-semibold text-texto">{estudante.nome}</h2>
      </header>
      <dl className="mt-2">
        <dt className="text-xs font-medium text-texto-suave">Matrícula</dt>
        <dd className="text-sm text-texto">{estudante.matricula}</dd>
        <dt className="mt-2 text-xs font-medium text-texto-suave">Situação</dt>
        <dd className="mt-0.5">
          <span
            className={`rounded px-2 py-0.5 text-xs ${
              coresSituacao[estudante.situacao] || "bg-destaque text-texto"
            }`}
          >
            {rotulosSituacao[situacao]}
          </span>
        </dd>
      </dl>
    </article>
  );
}
