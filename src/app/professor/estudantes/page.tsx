"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";

const estudantes = [
  { id: 1, nome: "Estudante 1", turma: "tulipa" },
  { id: 2, nome: "Estudante 2", turma: "betonia" },
  { id: 3, nome: "Estudante 3", turma: "abobora" },
];

const nomesTurmas = {
  tulipa: "Terceiro ano Tulipa",
  betonia: "Segundo ano Betônia",
  abobora: "Primeiro ano Abóbora",
};

export default function ListaAlunosPage() {
  const [turmaEscolhida, setTurmaEscolhida] = useState("");
  const [busca, setBusca] = useState("");
  const estudantesFiltrados = estudantes.filter(
    (estudante) =>
      (turmaEscolhida === "" || estudante.turma === turmaEscolhida) &&
      estudante.nome.toLowerCase().includes(busca.toLowerCase()),
  );
  return (
    <main className="min-h-screen bg-fundo p-4 text-texto">
      <div className="mx-auto max-w-3xl">
        <h1 className="mb-4 text-2xl font-bold">Estudantes</h1>

        <div className="mb-4">
          <TextField
            label="Buscar estudante"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            id="busca"
            type="text"
            placeholder="Digite o nome..."
          />
        </div>

        <div className="mb-4">
          <label htmlFor="turma" className="mb-1 block text-sm font-medium text-texto">
            Turma
          </label>
          <select
            value={turmaEscolhida}
            onChange={(e) => setTurmaEscolhida(e.target.value)}
            className="h-10 w-full rounded-padrao border border-borda bg-superficie px-3 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
            id="turma"
          >
            <option value="">Todas as turmas</option>
            <option value="tulipa">Terceiro ano Tulipa</option>
            <option value="betonia">Segundo ano Betônia</option>
            <option value="abobora">Primeiro ano Abóbora</option>
          </select>
        </div>

        <ul className="flex flex-col gap-3">
          {estudantesFiltrados.map((estudante) => (
            <li key={estudante.id} className="rounded-xl border border-borda bg-superficie p-4">
              <p className="text-lg font-semibold">{estudante.nome}</p>
              <p className="text-sm text-texto-suave">
                {nomesTurmas[estudante.turma as keyof typeof nomesTurmas]}
              </p>
              <Button className="mt-3 w-full">Ver registros</Button>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
