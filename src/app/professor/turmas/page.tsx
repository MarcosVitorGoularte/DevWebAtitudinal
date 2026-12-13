import TurmaCard from "./turmacard";
import Image from "next/image";
import Link from "next/link";
import { turmas } from "@/testedeturmas/turmas";

export default function TurmasPage() {
  return (
    <main className="min-h-screen bg-linear-to-b from-fundo to-destaque">
      <header
        className="mb-10 flex w-full top-0 left-0 z-50 h-15 justify-between items-center px-5 border-b 
      shadow-md border-borda bg-primario text-sobre-primario"
      >
        <div className="flex min-w-0 itens-center  gap-4 ">
          <span className="rounded-full bg-destaque p-1">
            <Image
              src="/user-round.svg"
              alt="Foto do professor"
              width={40}
              height={40}
              className="dark:invert"
            />
          </span>
          <div className="min-w-0">
            <p className="truncate text-xl font-bold">Natanael Magalhães</p>
            <p className="truncate text-sm">Pós-Doutor em Tecnologias Quânticas</p>
          </div>
        </div>
        <Link
          href="/"
          className="shrink-0 rounded-full bg-destaque p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sobre-primario"
        >
          <Image
            src="/log-out.svg"
            alt="Sair"
            width={30}
            height={30}
            className="aspect-square dark:invert"
          />
        </Link>
      </header>

      <section className="p-6">
        <h1 className="text-center text-3xl text-texto">Minhas Turmas</h1>
        <div className="mx-auto mt-2 h-1 w-24 rounded bg-primario" />
        <ul className="mt-8 space-y-6">
          {turmas.map((t) => (
            <TurmaCard key={t.id} turma={t} />
          ))}
        </ul>
      </section>
    </main>
  );
}
