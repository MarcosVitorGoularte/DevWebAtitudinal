# DevWebAtitudinal

Sistema web para apoiar o acompanhamento atitudinal de estudantes, com telas para estudantes, professores e coordenação. O projeto combina interfaces de demonstração com uma área de consulta de estudantes integrada ao Supabase.

**Escopo atual:** consultas de estudantes em modo somente leitura; as demais telas e formulários são protótipos e ainda não persistem avaliações no banco.

**Aplicação publicada:** [https://dev-web-atitudinal.vercel.app](https://devwebatitudinal.vercel.app/)

**Repositório:** [MarcosVitorGoularte/DevWebAtitudinal](https://github.com/MarcosVitorGoularte/DevWebAtitudinal)

> **Aviso:** dados fictícios, sem RLS, apenas para fins didáticos. As regras de acesso ao banco (policies) ainda não foram definidas, e a leitura no projeto remoto é pública.

## Integrantes

- Gustavo Tavares de Sousa
- Marcos Vitor Goularte
- Natanael Magalhães
- Pedro Colares

## Stack

- **Node.js 24 LTS** e npm
- **Next.js 16.5.1** e **React 19.3**
- **TypeScript 5.9.3** — versão atualmente instalada e declarada no projeto (`^5`)
- **Tailwind CSS 4.3**
- **Supabase** — PostgreSQL, Supabase CLI e `@supabase/ssr`
- **Vercel** — hospedagem e deploy contínuo

> A especificação do marco menciona TypeScript 7, mas o projeto ainda usa TypeScript 5.9.3. Atualize a dependência antes de apresentar o stack como TypeScript 7.

## Requisitos

- Node.js 24 e npm
- Docker em execução, para iniciar o Supabase local
- Conta no [Supabase](https://supabase.com) para o banco remoto
- Conta na [Vercel](https://vercel.com) para o deploy
- Git

## Executar localmente

Na primeira execução, clone o repositório, instale as dependências e crie o arquivo de ambiente:

```bash
git clone https://github.com/MarcosVitorGoularte/DevWebAtitudinal.git
cd DevWebAtitudinal
npm install
cp .env.example .env.local
```

Inicie o Supabase local:

```bash
npx supabase start
```

Copie a **API URL** e a chave pública (`publishable` ou `anon`) exibidas pelo comando para `.env.local`:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sua-chave-publica-local
```

O exemplo acima mostra o formato; use os valores exibidos pelo seu Supabase local. Em seguida, aplique as migrações, carregue o seed e inicie a aplicação:

```bash
npx supabase db reset
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). A raiz redireciona para `/students`. O Supabase Studio local fica em [http://127.0.0.1:54323](http://127.0.0.1:54323).

O comando `db reset` recria o banco local, aplica as migrações e executa `supabase/seeds/demo.sql`, conforme `supabase/config.jsonc`. **Ele apaga os dados que já existirem no banco local.**

> Com o banco local, `/students` aparece vazia mesmo depois do seed, porque o RLS está habilitado sem policies. Os dados podem ser conferidos no Supabase Studio. Para ver a lista na aplicação, use as variáveis do projeto remoto em `.env.local`.

### Comandos úteis

```bash
npm run lint       # verifica o código com ESLint
npm run build      # gera o build de produção
npm run start      # inicia o build de produção
npm run format     # formata o projeto com Prettier
npm run types      # regenera src/types/database.types.ts; requer Supabase local ativo
```

> Execute `npm run types` somente com o Supabase local ativo. O script redireciona a saída para o arquivo de tipos; se a geração falhar, confira esse arquivo antes de continuar. Depois, execute `npm run format` para formatá-lo.

## Telas disponíveis

| Rota                                            | Conteúdo                                               |
| ----------------------------------------------- | ------------------------------------------------------ |
| `/`                                             | Redireciona para `/students`                           |
| `/students`                                     | Lista estudantes do Supabase, com link para o detalhe  |
| `/lab/students`                                 | Listagem do marco anterior, sem link para o detalhe    |
| `/students/[studentId]`                         | Detalhes de um estudante                               |
| `/login`                                        | Tela de entrada/protótipo                              |
| `/aluno` e `/aluno/autoavaliacao`               | Telas de estudante; dados e formulários demonstrativos |
| `/professor/estudantes` e `/professor/registro` | Telas de consulta e registro demonstrativas            |
| `/professor/turmas` e `/professor/turmas/[id]`  | Lista de turmas e detalhes demonstrativos              |
| `/administracao`                                | Painel demonstrativo com gráficos e abas               |

As telas fora da consulta de estudantes ainda não gravam avaliações no banco.

## Banco de dados

O schema é versionado em `supabase/migrations/`, e as migrações são aplicadas nesta ordem:

1. `20261207030742_initial_schema.sql`: tabelas, constraints, índices e RLS.
2. `20261213233910_criado_em_tabelas_associativas.sql`: coluna `criado_em` em `professor_turma`, `criterio_atitude`, `nota_avaliacao` e `nota_autoavaliacao`.

O seed de demonstração está em `supabase/seeds/demo.sql` e contém usuários, turmas, estudantes, critérios e avaliações fictícios.

### Decisões de modelagem

- **`usuario` como entidade central:** guarda identidade, nome, nome de usuário, senha armazenada como hash, estado ativo, datas e perfil. As tabelas `estudante`, `responsavel`, `professor` e `coordenador` guardam os dados específicos de cada perfil e se relacionam com `usuario`.
- **`estudante.matricula` é `UNIQUE`:** impede que dois estudantes tenham a mesma matrícula. `usuario.usuario` também é único para evitar nomes de usuário duplicados.
- **`CHECK` nos domínios:** `situacao` aceita somente `ATIVO`, `INATIVO` ou `TRANSFERIDO`; `perfil` e `turno` têm conjuntos permitidos; notas ficam entre 0 e 5. Esses limites protegem o banco contra valores inválidos mesmo quando a aplicação muda.
- **Relacionamentos:** estudante referencia turma e responsável; avaliações relacionam estudante, etapa, professor e turma. As tabelas de associação usam chaves primárias compostas para impedir associações duplicadas.
- **Avaliação única por etapa:** `autoavaliacao` tem `UNIQUE (id_etapa, id_estudante)`, limitando a uma autoavaliação por estudante em cada etapa.
- **Data de criação:** `criado_em` (o `created_at` do projeto) é `timestamptz`, obrigatório e preenchido pelo banco com `now()`. `estudante`, `professor`, `responsavel` e `coordenador` não repetem a coluna, porque cada registro compartilha o `id` de um `usuario`, que já guarda essa data.
- **Índices:** aceleram consultas pelas chaves usadas para buscar estudantes por turma/responsável, avaliações por estudante/etapa e critérios relacionados.
- **RLS:** a migração inicial habilita Row Level Security nas 15 tabelas, mas não define policies. Sem elas, a chave pública não enxerga nenhuma linha em um banco criado só pelas migrações. O acesso de leitura do projeto remoto foi configurado diretamente no Supabase e não está versionado. Não exponha uma chave `service_role` no navegador nem em variáveis `NEXT_PUBLIC_*`.
- **Somente leitura na aplicação:** a camada `src/lib/data/students.ts` implementa consultas de listagem e detalhe; não implementa operações de escrita.

### Supabase remoto

Para aplicar as migrações ao projeto remoto:

```bash
npx supabase login
npx supabase link --project-ref SEU_PROJECT_REF
npx supabase db push
```

`db push` aplica as migrações, mas não carrega automaticamente o seed. Os dados em `demo.sql` são fictícios; revise-os antes de executá-los em qualquer banco compartilhado ou de produção.

## Deploy na Vercel

1. Abra a Vercel, escolha **Add New → Project** e importe `MarcosVitorGoularte/DevWebAtitudinal` do GitHub.
2. Em **Environment Variables**, configure as variáveis abaixo para Production, Preview e Development.
3. Clique em **Deploy**. A Vercel detecta o Next.js; novos pushes na branch de produção iniciam novos deploys.

Configure estas variáveis em **Project Settings → Environment Variables** para os ambientes necessários:

| Variável                               | Valor                                              |
| -------------------------------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`             | URL do projeto Supabase remoto                     |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Chave pública `publishable` (ou `anon`) do projeto |

Obtenha os valores em **Supabase → Project Settings → API**. Após alterar variáveis, faça um novo deploy. Nunca coloque a chave `service_role` em variáveis `NEXT_PUBLIC_*` nem a envie ao Git.

**URL pública:** [https://devwebatitudinal.vercel.app/](https://devwebatitudinal.vercel.app/)

## Estrutura relevante

```text
.
├── .env.example                              # Modelo das variáveis de ambiente
├── README.md                                 # Documentação do projeto
├── package.json                              # Scripts e dependências
├── package-lock.json                         # Versões resolvidas das dependências
├── next.config.ts                            # Configuração do Next.js
├── public/
│   ├── calendar.svg                          # Ícone de calendário
│   ├── chart-pie.svg                         # Ícone de gráfico
│   ├── chevron-right.svg                     # Ícone de navegação
│   ├── der.drawio                            # Fonte editável do DER (draw.io)
│   ├── der.png                               # Diagrama entidade-relacionamento
│   ├── file-clock.svg                        # Ícone de histórico
│   ├── file.svg                              # Ícone de arquivo
│   ├── globe.svg                             # Ícone de idioma
│   ├── lock.svg                              # Ícone de bloqueio
│   ├── log-out.svg                           # Ícone de saída
│   ├── logo.png                              # Logo usada no Header
│   ├── next.svg                              # Marca Next.js
│   ├── person.svg                            # Ícone de pessoa
│   ├── uml.png                               # Diagrama de classes
│   ├── user-round.svg                        # Ícone de usuário
│   ├── users.svg                             # Ícone de grupo
│   ├── vercel.svg                            # Marca Vercel
│   └── window.svg                            # Ícone de janela
├── supabase/
│   ├── config.jsonc                          # Configuração local, portas e seed
│   ├── migrations/
│   │   ├── 20261207030742_initial_schema.sql # Schema, constraints, índices e RLS
│   │   └── 20261213233910_criado_em_tabelas_associativas.sql # Coluna criado_em nas associativas
│   └── seeds/demo.sql                        # Dados fictícios para desenvolvimento
├── src/
│   ├── app/
│   │   ├── layout.tsx                        # Layout raiz, fontes, Header e tema
│   │   ├── globals.css                       # Tokens de design e temas claro/escuro
│   │   ├── page.tsx                          # Redirecionamento da raiz
│   │   ├── not-found.tsx                     # Página 404
│   │   ├── administracao/page.tsx            # Painel administrativo demonstrativo
│   │   ├── aluno/page.tsx                    # Início do estudante
│   │   ├── aluno/autoavaliacao/page.tsx      # Formulário demonstrativo
│   │   ├── lab/students/page.tsx             # Listagem integrada ao Supabase
│   │   ├── login/page.tsx                    # Entrada/protótipo
│   │   ├── professor/estudantes/page.tsx     # Tela de estudantes do professor
│   │   ├── professor/registro/page.tsx       # Registro demonstrativo
│   │   ├── professor/turmas/page.tsx         # Lista de turmas
│   │   ├── professor/turmas/turmacard.tsx    # Cartão de turma
│   │   ├── professor/turmas/[id]/page.tsx    # Detalhes demonstrativos de turma
│   │   ├── students/layout.tsx               # Layout da área de estudantes
│   │   ├── students/page.tsx                 # Listagem de estudantes
│   │   ├── students/loading.tsx              # Estado de carregamento
│   │   ├── students/error.tsx                # Estado de erro
│   │   ├── students/[studentId]/layout.tsx   # Layout do detalhe
│   │   └── students/[studentId]/page.tsx     # Detalhes de estudante
│   ├── components/
│   │   ├── graficosAdministracao/GraficoGeral.tsx   # Gráfico geral
│   │   ├── graficosAdministracao/GraficoPeriodo.tsx # Gráfico por período
│   │   ├── graficosAdministracao/GraficoRadar.tsx   # Gráfico radar
│   │   ├── graficosAdministracao/GraficoTurma.tsx   # Gráficos por turma
│   │   ├── header/index.tsx                  # Cabeçalho e navegação global
│   │   ├── informacoesTurma/StatusCard.tsx    # Cartão de status
│   │   ├── informacoesTurma/barraCriterios.tsx # Barra de critérios
│   │   ├── students/student-card.tsx         # Cartão de estudante
│   │   ├── theme/theme-toogle.tsx            # Alternância de tema
│   │   ├── ui/button.tsx                     # Botão com variantes CVA
│   │   └── ui/text-field.tsx                 # Campo de texto com variantes CVA
│   ├── lib/
│   │   ├── data/index.ts                     # Exporta as funções de consulta
│   │   ├── data/students.ts                  # Consultas de estudante ao Supabase
│   │   ├── supabase/client.ts                # Cliente Supabase para navegador
│   │   ├── supabase/server.ts                # Cliente Supabase para servidor
│   │   ├── theme/theme-provider.tsx          # Estado e persistência do tema
│   │   └── utils/cn.ts                       # Composição de classes CSS
│   ├── testedeturmas/turmas.ts               # Dados de teste de turmas
│   └── types/
│       ├── database.types.ts                 # Tipos do schema do banco
│       └── domain.ts                         # Tipos do domínio da aplicação
└── wireframe&mapadenavegacao/
    ├── mapa-de-navegacao.png                 # Mapa de navegação
    ├── wireframes-desktop.png                # Wireframes desktop
    └── wireframecelular.png                  # Wireframe para celular
```

## Diagramas e wireframes

O repositório contém o [mapa de navegação](./wireframe%26mapadenavegacao/mapa-de-navegacao.png), os [wireframes desktop](./wireframe%26mapadenavegacao/wireframes-desktop.png) e o [wireframe celular](./wireframe%26mapadenavegacao/wireframecelular.png).

### Diagrama de classes (UML)

![Diagrama de classes do sistema de avaliação atitudinal](./public/uml.png)

### Diagrama entidade-relacionamento (DER)

![Diagrama entidade-relacionamento do banco de dados](./public/der.drawio.png)

O arquivo editável está em [`public/der.drawio`](./public/der.drawio) e pode ser aberto no [draw.io](https://app.diagrams.net).

## Decisões de interface

- **Tokens:** cores, tipografia, espaçamento e raio de borda são definidos em `src/app/globals.css` e expostos ao Tailwind por `@theme inline`.
- **Composição de classes:** `src/lib/utils/cn.ts` combina classes e resolve conflitos do Tailwind.
- **Componentes:** Button e TextField usam variantes tipadas via CVA.
- **Acessibilidade:** controles devem manter rótulos e contraste adequado. O foco pelo teclado é mostrado com `focus-visible`, em um contorno de 2 px na cor `primario`.

### Paleta

As telas não usam cores fixas, apenas os tokens abaixo. Cada token vira uma classe do Tailwind, como `bg-fundo`, `text-texto` ou `border-borda`.

| Token             | Claro     | Escuro    | Uso                                      |
| ----------------- | --------- | --------- | ---------------------------------------- |
| `fundo`           | `#f8fafc` | `#0f172a` | Fundo das páginas                        |
| `superficie`      | `#ffffff` | `#1e293b` | Cartões, formulários e campos            |
| `borda`           | `#cbd5e1` | `#475569` | Bordas e divisórias                      |
| `texto`           | `#0f172a` | `#f1f5f9` | Texto principal                          |
| `texto-suave`     | `#475569` | `#cbd5e1` | Texto secundário                         |
| `primario`        | `#1d4ed8` | `#3b82f6` | Botões, barras, links e contorno de foco |
| `primario-hover`  | `#1e40af` | `#60a5fa` | Estado hover dos botões                  |
| `erro`            | `#b91c1c` | `#f87171` | Mensagens de erro                        |
| `sobre-primario`  | `#ffffff` | `#0f172a` | Texto sobre `primario`                   |
| `destaque`        | `#dbeafe` | `#1e3a5f` | Fundos de destaque e trilhas das barras  |
| `cabecalho`       | `#00598a` | `#00598a` | Fundo do cabeçalho                       |
| `sobre-cabecalho` | `#ffffff` | `#ffffff` | Texto do cabeçalho                       |
| `painel`          | `#1e293b` | `#0f172a` | Painéis escuros de indicadores           |
| `sobre-painel`    | `#f8fafc` | `#f8fafc` | Texto dos painéis                        |
| `painel-aviso`    | `#fde047` | `#fde047` | Indicador de atenção nos painéis         |
| `painel-erro`     | `#f87171` | `#f87171` | Indicador crítico nos painéis            |
| `sucesso`         | `#166534` | `#86efac` | Texto de sucesso                         |
| `sucesso-fundo`   | `#dcfce7` | `#14532d` | Fundo de sucesso                         |
| `aviso`           | `#854d0e` | `#fde047` | Texto de aviso                           |
| `aviso-fundo`     | `#fef9c3` | `#713f12` | Fundo de aviso                           |
| `erro-fundo`      | `#fee2e2` | `#450a0a` | Fundo de erro                            |
| `grafico-1`       | `#38bdf8` | `#7dd3fc` | Primeira série dos gráficos              |
| `grafico-2`       | `#0284c7` | `#0ea5e9` | Segunda série dos gráficos               |
| `grafico-3`       | `#1e293b` | `#f1f5f9` | Terceira série dos gráficos              |

Outros tokens: `--spacing-secao` (2rem), `--radius-padrao` (0.5rem) e as fontes Geist e Geist Mono.

### Tema

O botão do cabeçalho alterna entre **Claro**, **Escuro** e **Sistema**, que é o padrão e segue a preferência do dispositivo. A escolha fica no `localStorage`, na chave `avaliacao-estudantes:theme`, e é aplicada pelo atributo `data-theme` no `<html>`. Um script no `<head>` define o tema antes da primeira pintura, para evitar o piscar de tela (FOUC).

### Breakpoints

O layout é mobile-first: a base atende telas pequenas, e os breakpoints padrão do Tailwind ajustam as maiores.

| Breakpoint | Largura mínima | O que muda                                        |
| ---------- | -------------- | ------------------------------------------------- |
| base       | —              | Uma coluna, com cabeçalho e navegação empilhados  |
| `sm`       | 640 px         | Lista de estudantes e formulários em duas colunas |
| `md`       | 768 px         | Cabeçalho em uma linha, com a navegação à direita |
| `lg`       | 1024 px        | Lista de estudantes em três colunas               |

Os painéis e gráficos usam grades com `auto-fit`, que se ajustam ao espaço disponível. No painel administrativo, `max-[350px]` reduz o espaçamento das abas em telas muito estreitas.

## Limitações conhecidas

- Os dados do seed são fictícios.
- A aplicação ainda não possui autenticação funcional.
- As telas e formulários de aluno, professor e administração são demonstrativos; a integração com o banco é somente de leitura para estudantes.
- A migração habilita RLS, mas não inclui policies. Por isso, a aplicação não lista estudantes em um banco criado só pelas migrações.
