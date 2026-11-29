export type Turno = "MATUTINO" | "VESPERTINO" | "NOTURNO" | "INTEGRAL";
export type Nota = 0 | 1 | 2 | 3 | 4 | 5;
export type Perfil = "ESTUDANTE" | "PROFESSOR" | "COORDENADOR" | "RESPONSAVEL";
export type Situacao = "ATIVO" | "INATIVO" | "TRANSFERIDO";
export type Usuario = Estudante | Professor | Coordenador | Responsavel;
export type UsuarioDoPerfil<P extends Perfil> = Extract<Usuario, { perfil: P }>;

export type Auditavel = {
  criadoEm: string;
  atualizadoEm: string;
};

export type Arquivavel = {
  arquivadoEm: string | null;
};

export type UsuarioBase = {
  id: string;
  nome: string;
  usuario: string;
  isAtivo: boolean;
} & Auditavel;

export type Estudante = UsuarioBase & {
  perfil: "ESTUDANTE";
  matricula: number;
  turmaId: string;
  responsavelId: string;
  situacao: Situacao;
};

export type Professor = UsuarioBase & {
  perfil: "PROFESSOR";
  especialidade: string;
};

export type Coordenador = UsuarioBase & {
  perfil: "COORDENADOR";
};

export type Responsavel = UsuarioBase & {
  perfil: "RESPONSAVEL";
  telefone: string;
};

export type Turma = {
  id: string;
  nome: string;
  serie: string;
  anoLetivo: number;
  turno: Turno;
} & Auditavel &
  Arquivavel;

export type ProfessorTurma = {
  professorId: string;
  turmaId: string;
};

export type Etapa = {
  id: string;
  nome: string;
  inicio: string;
  termino: string;
} & Auditavel;

export type Criterio = {
  id: string;
  nome: string;
  coordenadorId: string;
} & Auditavel &
  Arquivavel;

export type Atitude = {
  id: string;
  nome: string;
} & Auditavel &
  Arquivavel;

export type CriterioAtitude = {
  criterioId: string;
  atitudeId: string;
};

export type Avaliacao = {
  id: string;
  data: string;
  observacao: string | null;
  etapaId: string;
  estudanteId: string;
  professorId: string;
  turmaId: string;
} & Auditavel;

export type NotaAvaliacao = {
  avaliacaoId: string;
  criterioId: string;
  valor: Nota;
};

export type Autoavaliacao = {
  id: string;
  data: string;
  texto: string | null;
  etapaId: string;
  estudanteId: string;
  turmaId: string;
} & Auditavel;

export type NotaAutoavaliacao = {
  autoavaliacaoId: string;
  criterioId: string;
  valor: Nota;
};

export type ActionResult<T> =
  | { ok: true; data: T }
  | {
      ok: false;
      error: {
        code: string;
        message: string;
        fields?: Record<string, string[]>;
      };
    };
