alter table public.professor_turma
  add column criado_em timestamptz not null default now();

alter table public.criterio_atitude
  add column criado_em timestamptz not null default now();

alter table public.nota_autoavaliacao
  add column criado_em timestamptz not null default now();

alter table public.nota_avaliacao
  add column criado_em timestamptz not null default now();
