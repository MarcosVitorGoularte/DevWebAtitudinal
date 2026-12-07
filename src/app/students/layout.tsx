import Link from "next/link";
import { ThemeToggle } from "@/components/theme/theme-toogle";

export default function EstudantesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-fundo">
      <header className="border-b border-borda bg-superficie">
        <div className="mx-auto flex max-w-4xl items-center justify-between p-4">
          <Link href="/lab/students" className="text-lg font-bold text-texto">
            Avaliação de Estudantes
          </Link>
          <ThemeToggle />
        </div>
      </header>
      <main className="mx-auto max-w-4xl p-6">{children}</main>
    </div>
  );
}
