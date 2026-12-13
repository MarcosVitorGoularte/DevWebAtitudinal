import { Button } from "@/components/ui/button";

export default function AutoavaliacaoPage() {
  return (
    <main className="min-h-screen bg-fundo p-4 text-texto">
      <section className="mx-auto w-full max-w-3xl rounded-xl border border-borda bg-superficie p-8 shadow-md">
        <h1 className="text-2xl font-bold text-texto">Autoavaliação</h1>
        <p className="mt-2 text-sm text-texto-suave">
          Reflita sobre seu desenvolvimento neste período.
        </p>

        <form className="mt-6 space-y-4">
          <div>
            <label
              htmlFor="materia"
              className="block text-xs font-semibold uppercase tracking-wider text-texto-suave"
            >
              Matéria
            </label>
            <select
              id="materia"
              name="materia"
              required
              defaultValue=""
              className="mt-1 w-full rounded-md border border-borda bg-superficie p-2 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
            >
              <option value="" disabled>
                Selecione a matéria...
              </option>
              <option>Português</option>
              <option>Matemática</option>
              <option>Ciências</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="data"
              className="block text-xs font-semibold uppercase tracking-wider text-texto-suave"
            >
              Data da avaliação
            </label>
            <input
              id="data"
              name="data"
              type="date"
              required
              className="mt-1 w-full rounded-md border border-borda bg-superficie p-2 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
            />
          </div>

          <div className="rounded-lg border border-borda bg-fundo p-4">
            <h2 className="text-sm font-bold text-texto">Avalie cada critério de 0% a 100%</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["presenca", "Presença"],
                ["participacao", "Participação"],
                ["atividades", "Atividades"],
                ["comportamento", "Comportamento"],
              ].map(([name, label]) => (
                <div key={name}>
                  <label htmlFor={name} className="block text-sm font-medium text-texto">
                    {label}
                  </label>
                  <div className="relative mt-1">
                    <input
                      id={name}
                      name={name}
                      type="number"
                      min="0"
                      max="100"
                      defaultValue="0"
                      required
                      className="w-full rounded-md border border-borda bg-superficie p-2 pr-9 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
                    />
                    <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sm text-texto-suave">
                      %
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-lg bg-destaque p-3 text-sm font-bold text-texto">
            <span>Média geral</span>
            <span>Será calculada após a avaliação</span>
          </div>

          <div>
            <label
              htmlFor="observacoes"
              className="block text-xs font-semibold uppercase tracking-wider text-texto-suave"
            >
              Comentário (opcional)
            </label>
            <textarea
              id="observacoes"
              name="observacoes"
              rows={3}
              placeholder="Escreva uma reflexão sobre seu período..."
              className="mt-1 w-full rounded-md border border-borda bg-superficie p-2 text-sm text-texto focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
            />
          </div>

          <Button type="button">Salvar autoavaliação</Button>
        </form>
      </section>
    </main>
  );
}
