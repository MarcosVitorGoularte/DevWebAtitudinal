import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Login() {
  return (
    <main className="min-h-screen flex items-center justify-center p-4">
      <section className="w-full max-w-md rounded-xl border border-borda bg-superficie p-8 shadow-md">
        <h1 className="text-2xl font-bold text-texto">Que bom ter você aqui.</h1>

        <p className="mt-2 text-sm text-texto-suave">
          Entre para acompanhar sua jornada de desenvolvimento.
        </p>

        <form className="mt-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label htmlFor="identificador" className="text-sm font-medium text-texto">
              E-mail
            </label>

            <div className="relative">
              <Image
                src="/person.svg"
                alt="Ícone de uma pessoa. Ao lado do campo de e-mail."
                width={20}
                height={20}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 brightness-10 dark:brightness-100"
              />

              <input
                type="text"
                id="identificador"
                name="identificador"
                placeholder="Digite seu e-mail"
                required
                className="w-full rounded-md border border-borda bg-superficie py-2 pl-10 pr-3 text-texto placeholder:text-texto-suave focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1">
            <label htmlFor="senha" className="text-sm font-medium text-texto">
              Senha
            </label>

            <div className="relative">
              <Image
                src="/lock.svg"
                alt="Ícone de um cadeado. Ao lado do campo de senha."
                width={20}
                height={20}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 brightness-10 dark:brightness-100"
              />

              <input
                type="password"
                id="senha"
                name="senha"
                placeholder="Digite sua senha"
                required
                className="w-full rounded-md border border-borda bg-superficie py-2 pl-10 pr-3 text-texto placeholder:text-texto-suave focus-visible:border-primario focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primario"
              />
            </div>
          </div>

          <div className="flex justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5">
              <label htmlFor="conectado" className="text-sm text-texto">
                Permanecer Conectado{" "}
              </label>
              <input
                type="checkbox"
                id="conectado"
                name="conectado"
                className="size-5 cursor-pointer"
              />
            </div>
            <Link href="" className="text-sm text-texto underline-offset-2 hover:underline">
              Esqueci minha senha
            </Link>
          </div>

          <Button type="submit" className="cursor-pointer">
            Entrar
          </Button>
        </form>
      </section>
    </main>
  );
}
