import Link from "next/link";
export default function DetalhesEstudanteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <Link href="/students" className="mb-4 inline-block text-sm text-primario hover:underline">
        ← Voltar para os estudantes
      </Link>
      {children}
    </div>
  );
}
