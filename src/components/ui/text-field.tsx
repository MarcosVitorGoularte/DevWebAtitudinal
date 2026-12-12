"use client";

import { useId, type ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils/cn";

const textFieldVariants = cva(
  "w-full rounded-padrao border text-texto outline-none transition-colors placeholder:text-texto-suave focus-visible:ring-2 focus-visible:ring-primario disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        outline: "border-borda bg-superficie",
        filled: "border-transparent bg-fundo",
      },
      size: {
        sm: "h-9 px-2 text-sm",
        md: "h-10 px-3 text-sm",
        lg: "h-12 px-4 text-base",
      },
    },
    defaultVariants: {
      variant: "outline",
      size: "md",
    },
  },
);

type TextFieldProps = Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof textFieldVariants> & {
    label: string;
    error?: string;
  };

export function TextField({
  label,
  error,
  variant,
  size,
  className,
  id,
  ...inputProps
}: TextFieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;
  const describedBy =
    [inputProps["aria-describedby"], error ? errorId : undefined].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div className="w-full">
      <label htmlFor={inputId} className="mb-1 block text-sm font-medium text-texto">
        {label}
      </label>

      <input
        {...inputProps}
        id={inputId}
        aria-describedby={describedBy}
        aria-invalid={error ? true : inputProps["aria-invalid"]}
        className={cn(
          textFieldVariants({ variant, size }),
          error && "border-erro focus-visible:ring-erro",
          className,
        )}
      />

      {error && (
        <p id={errorId} role="alert" className="mt-1 text-sm text-erro">
          {error}
        </p>
      )}
    </div>
  );
}
