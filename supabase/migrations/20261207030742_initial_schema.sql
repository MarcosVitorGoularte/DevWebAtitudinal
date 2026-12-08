create extension if not exists pgcrypto;

create table public.usuario (
  id_usuario uuid primary key default gen_random_uuid(),
  nome text not null
    check (char_length(btrim(nome)) between 1 and 50),
  usuario text not null unique
    check (char_length(btrim(usuario)) between 1 and 50),
  senha text not null
    check (char_length(senha) between 1 and 100),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  perfil text not null
    check (perfil in ('ESTUDANTE', 'RESPONSAVEL', 'PROFESSOR', 'COORDENADOR')),
  unique (id_usuario, perfil)
);

create table public.responsavel (
  id_usuario uuid primary key,
  telefone text not null
    check (char_length(btrim(telefone)) between 1 and 11),
  perfil text not null default 'RESPONSAVEL'
    check (perfil = 'RESPONSAVEL'),
  foreign key (id_usuario, perfil)
    references public.usuario (id_usuario, perfil) on delete cascade
);

create table public.professor (
  id_usuario uuid primary key,
  especialidade text not null
    check (char_length(btrim(especialidade)) between 1 and 50),
  perfil text not null default 'PROFESSOR'
    check (perfil = 'PROFESSOR'),
  foreign key (id_usuario, perfil)
    references public.usuario (id_usuario, perfil) on delete cascade
);

create table public.coordenador (
  id_usuario uuid primary key,
  perfil text not null default 'COORDENADOR'
    check (perfil = 'COORDENADOR'),
  foreign key (id_usuario, perfil)
    references public.usuario (id_usuario, perfil) on delete cascade
);

create table public.turma (
  id_turma uuid primary key default gen_random_uuid(),
  nome text not null
    check (char_length(btrim(nome)) between 1 and 50),
  serie text not null
    check (char_length(btrim(serie)) between 1 and 50),
  ano_letivo integer not null
    check (ano_letivo between 2000 and 2100),
  turno text not null
    check (turno in ('MATUTINO', 'VESPERTINO', 'NOTURNO', 'INTEGRAL')),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  arquivado_em timestamptz
);

create table public.estudante (
  id_usuario uuid primary key,
  matricula bigint not null unique
    check (matricula > 0),
  situacao text not null default 'ATIVO'
    check (situacao in ('ATIVO', 'INATIVO', 'TRANSFERIDO')),
  id_turma uuid not null
    references public.turma (id_turma) on delete restrict,
  id_responsavel uuid not null
    references public.responsavel (id_usuario) on delete restrict,
  perfil text not null default 'ESTUDANTE'
    check (perfil = 'ESTUDANTE'),
  foreign key (id_usuario, perfil)
    references public.usuario (id_usuario, perfil) on delete cascade
);

create index estudante_id_turma_idx on public.estudante (id_turma);
create index estudante_id_responsavel_idx on public.estudante (id_responsavel);

create table public.professor_turma (
  id_professor uuid not null
    references public.professor (id_usuario) on delete cascade,
  id_turma uuid not null
    references public.turma (id_turma) on delete cascade,
  primary key (id_professor, id_turma)
);

create index professor_turma_id_turma_idx on public.professor_turma (id_turma);

create table public.etapa (
  id_etapa uuid primary key default gen_random_uuid(),
  nome text not null
    check (char_length(btrim(nome)) between 1 and 50),
  inicio date not null,
  termino date not null,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  check (termino >= inicio)
);

create table public.atitude (
  id_atitude uuid primary key default gen_random_uuid(),
  nome text not null
    check (char_length(btrim(nome)) between 1 and 80),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  arquivado_em timestamptz
);

create table public.criterio (
  id_criterio uuid primary key default gen_random_uuid(),
  nome text not null
    check (char_length(btrim(nome)) between 1 and 80),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  arquivado_em timestamptz,
  id_coordenador uuid not null
    references public.coordenador (id_usuario) on delete restrict
);

create index criterio_id_coordenador_idx on public.criterio (id_coordenador);

create table public.criterio_atitude (
  id_criterio uuid not null
    references public.criterio (id_criterio) on delete cascade,
  id_atitude uuid not null
    references public.atitude (id_atitude) on delete cascade,
  primary key (id_criterio, id_atitude)
);

create index criterio_atitude_id_atitude_idx
  on public.criterio_atitude (id_atitude);

create table public.autoavaliacao (
  id_autoavaliacao uuid primary key default gen_random_uuid(),
  data date not null,
  texto text
    check (char_length(texto) <= 500),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  id_etapa uuid not null
    references public.etapa (id_etapa) on delete restrict,
  id_estudante uuid not null
    references public.estudante (id_usuario) on delete restrict,
  id_turma uuid not null
    references public.turma (id_turma) on delete restrict,
  constraint autoavaliacao_etapa_estudante_key
    unique (id_etapa, id_estudante)
);

create index autoavaliacao_id_estudante_idx
  on public.autoavaliacao (id_estudante);
create index autoavaliacao_id_turma_idx
  on public.autoavaliacao (id_turma);

create table public.nota_autoavaliacao (
  id_criterio uuid not null
    references public.criterio (id_criterio) on delete restrict,
  id_autoavaliacao uuid not null
    references public.autoavaliacao (id_autoavaliacao) on delete cascade,
  valor integer not null
    check (valor between 0 and 5),
  primary key (id_criterio, id_autoavaliacao)
);

create index nota_autoavaliacao_id_autoavaliacao_idx
  on public.nota_autoavaliacao (id_autoavaliacao);

create table public.avaliacao (
  id_avaliacao uuid primary key default gen_random_uuid(),
  data date not null,
  observacao text
    check (char_length(observacao) <= 500),
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now(),
  id_etapa uuid not null
    references public.etapa (id_etapa) on delete restrict,
  id_estudante uuid not null
    references public.estudante (id_usuario) on delete restrict,
  id_professor uuid not null,
  id_turma uuid not null,
  foreign key (id_professor, id_turma)
    references public.professor_turma (id_professor, id_turma)
    on delete restrict
);

create index avaliacao_id_etapa_idx on public.avaliacao (id_etapa);
create index avaliacao_id_estudante_idx on public.avaliacao (id_estudante);
create index avaliacao_professor_turma_idx
  on public.avaliacao (id_professor, id_turma);

create table public.nota_avaliacao (
  id_criterio uuid not null
    references public.criterio (id_criterio) on delete restrict,
  id_avaliacao uuid not null
    references public.avaliacao (id_avaliacao) on delete cascade,
  valor integer not null
    check (valor between 0 and 5),
  primary key (id_criterio, id_avaliacao)
);

create index nota_avaliacao_id_avaliacao_idx
  on public.nota_avaliacao (id_avaliacao);

alter table public.usuario enable row level security;
alter table public.responsavel enable row level security;
alter table public.professor enable row level security;
alter table public.coordenador enable row level security;
alter table public.turma enable row level security;
alter table public.estudante enable row level security;
alter table public.professor_turma enable row level security;
alter table public.etapa enable row level security;
alter table public.atitude enable row level security;
alter table public.criterio enable row level security;
alter table public.criterio_atitude enable row level security;
alter table public.autoavaliacao enable row level security;
alter table public.nota_autoavaliacao enable row level security;
alter table public.avaliacao enable row level security;
alter table public.nota_avaliacao enable row level security;