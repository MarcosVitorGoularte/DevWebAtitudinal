"use client";

import { Button } from "@/components/ui/button";

export default function StudentsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert" className="rounded-padrao border border-erro bg-erro-fundo p-4">
      <h2 className="text-lg font-semibold text-erro">Algo deu errado.</h2>
      <p className="mt-1 text-sm text-texto">{error.message}</p>
      <Button type="button" variant="destructive" onClick={reset} className="mt-3">
        Tentar novamente
      </Button>
    </div>
  );
}
