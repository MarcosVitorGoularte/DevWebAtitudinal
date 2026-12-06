"use client";

export default function StudentsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div role="alert" className="rounded-padrao border border-red-300 bg-red-50 p-4">
      <h2 className="text-lg font-semibold text-red-800">Algo deu errado.</h2>
      <p className="mt-1 text-sm text-red-700">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-3 rounded-padrao bg-red-600 px-4 py-2 text-white
hover:bg-red-700"
      >
        Tentar novamente
      </button>
    </div>
  );
}
