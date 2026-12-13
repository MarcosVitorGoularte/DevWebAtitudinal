import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function RegistroPage() {
  return (
    <main className="min-h-screen bg-fundo p-4 text-texto">
      <section className="mx-auto w-full max-w-3xl rounded-xl border border-borda bg-superficie p-8 shadow-md">
        <h1 className="text-2xl font-bold text-texto">Registro do estudante</h1>
        <p className="mt-2 text-sm text-texto-suave">
          Selecione a turma e o estudante para preencher a avaliação.
        </p>

        <div className="mt-6 space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-texto-suave">
                Turma
              </label>
              <select className="mt-1 w-full rounded-md border border-borda bg-superficie p-2 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario">
                <option>Selecione a turma...</option>
                <option>3º Ano - Tulipa</option>
                <option>2º Ano - Betônia</option>
                <option>1º Ano - Abóbora</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-texto-suave">
                Estudante
              </label>
              <select className="mt-1 w-full rounded-md border border-borda bg-superficie p-2 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario">
                <option>Selecione o estudante...</option>
                <option>Estudante 1</option>
                <option>Ana C.</option>
                <option>Rafael</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Data da Avaliação
            </label>
            <input
              type="date"
              className="mt-1 w-full rounded-md border border-borda bg-superficie p-2 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
            />
          </div>

          <div className="rounded-lg border border-borda bg-fundo p-4 space-y-3">
            <h2 className="text-sm font-bold text-texto">Dimensões Atitudinais</h2>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-texto">
                <span>Responsabilidade / Atividades</span>
                <span>80%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-destaque overflow-hidden">
                <div className="h-full bg-primario rounded-full" style={{ width: "80%" }}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-texto">
                <span>Participação</span>
                <span>70%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-destaque overflow-hidden">
                <div className="h-full bg-primario rounded-full" style={{ width: "70%" }}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-medium text-texto">
                <span>Presença e Pontualidade</span>
                <span>90%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-destaque overflow-hidden">
                <div className="h-full bg-primario rounded-full" style={{ width: "90%" }}></div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-destaque p-3 text-sm font-bold text-texto">
            <span>Média Geral do Período:</span>
            <span>8.0 (Bom)</span>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-texto-suave">
              Texto opcional de avaliação (Observações)
            </label>
            <textarea
              rows={3}
              placeholder="Insira comentários qualitativos sobre o comportamento ou desempenho..."
              className="mt-1 w-full rounded-md border border-borda bg-superficie p-2 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
            ></textarea>
          </div>
        </div>
        <Link href="/professor/turmas/">
          <Button className="mt-6">Salvar registro</Button>
        </Link>
      </section>
    </main>
  );
}
