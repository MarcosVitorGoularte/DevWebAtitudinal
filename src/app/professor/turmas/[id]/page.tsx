import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { turmas } from "@/testedeturmas/turmas";
import StatCard from "@/components/informacoesTurma/StatusCard";
import BarraCriterios from "@/components/informacoesTurma/barraCriterios";
import { Suspense } from "react";

const iconesCriterio = ["/users.svg", "/calendar.svg", "/user-round.svg", "/file-clock.svg"];

export default async function TurmaPage({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={<p className="p-6">Carregando</p>}>
      <TurmaConteudo params={params} />
    </Suspense>
  );
}

async function TurmaConteudo({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const turma = turmas.find((t) => t.id === Number(id));

  if (!turma) notFound();

  return (
    <main className="min-h-dvh bg-fundo pb-8 text-texto">
      <header className="flex items-center justify-between gap-2 bg-superficie px-5 py-2 shadow-md">
        <div className="min-w-0">
          <Link
            href="/professor/turmas"
            className="mb-3 inline-block rounded-lg bg-destaque px-3 py-1 text-sm"
          >
            Voltar
          </Link>
          <h1 className="truncate text-xl font-bold text-texto">{turma.nome}</h1>
        </div>
        <span className="shrink-0 rounded-full bg-destaque p-1">
          <Image
            src="/user-round.svg"
            alt="Foto do professor"
            width={32}
            height={32}
            className="aspect-square dark:invert"
          />
        </span>
      </header>

      <section className="space-y-4 p-5">
        <Link
          href={"/professor/registro"}
          className="mx-auto block w-fit rounded-full bg-primario px-8 py-3 font-bold text-sobre-primario shadow-lg"
        >
          {" "}
          + Registrar Atitude{" "}
        </Link>
        <div className="grid grid-cols-2 gap-4">
          <Link href="/professor/estudantes" className="grid rounded-2xl">
            <StatCard icone="/user-round.svg" titulo="Alunos Matriculados">
              <p className="text-4xl font-bold">{turma.alunos}</p>
            </StatCard>
          </Link>
          <StatCard icone="/file.svg" titulo="Registro de Alunos no Periodo">
            <p className="text-4xl font-bold">{turma.registros}</p>
          </StatCard>

          <StatCard icone="/chart-pie.svg" titulo="Média de Engajamento">
            <div
              className="grid size-24 place-items-center rounded-full"
              style={{
                background:
                  "conic-gradient(var(--primario) " + turma.engajamento + "%, var(--borda) 0)",
              }}
            >
              <div className="grid size-18 place-items-center rounded-full bg-superficie text-xl font-bold">
                {turma.engajamento}%
              </div>
            </div>
          </StatCard>

          <StatCard icone="/file-clock.svg" titulo="Ultimo Registro">
            <p className="text-3xl font-bold">{turma.ultimoRegistro}</p>
          </StatCard>
        </div>
        <div className="rounded-2xl border border-borda bg-superficie p-5 shadow-md">
          <h2 className="mb-4 text-center tex-xl font-bold">Critérios de Avaliação Atitudinal</h2>
          <div className="space-y-4">
            {turma.criterios.map((c, i) => (
              <BarraCriterios
                key={c.nome}
                icone={iconesCriterio[i]}
                nome={c.nome}
                valor={c.valor}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
