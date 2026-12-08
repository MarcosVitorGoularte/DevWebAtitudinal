insert into public.usuario (id_usuario, nome, usuario, senha, ativo, criado_em, atualizado_em, perfil) values
  ('c0000000-0000-0000-0000-000000000001', 'Carla Coordenadora', 'carla.coordenadora', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'COORDENADOR'),
  ('a0000000-0000-0000-0000-000000000001', 'Paulo Professor', 'paulo.professor', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'PROFESSOR'),
  ('b0000000-0000-0000-0000-000000000001', 'Marcos Pereira', 'marcos.pereira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000002', 'Fernanda Santos', 'fernanda.santos', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000003', 'Carlos Oliveira', 'carlos.oliveira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000004', 'Patrícia Costa', 'patricia.costa', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000005', 'Eduardo Rodrigues', 'eduardo.rodrigues', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000006', 'Renata Almeida', 'renata.almeida', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000007', 'Sandra Ferreira', 'sandra.ferreira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000008', 'Roberto Martins', 'roberto.martins', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000009', 'Juliana Carvalho', 'juliana.carvalho', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000010', 'André Lima', 'andre.lima', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000011', 'Cláudia Barbosa', 'claudia.barbosa', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('b0000000-0000-0000-0000-000000000012', 'Marcelo Nascimento', 'marcelo.nascimento', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'RESPONSAVEL'),
  ('e0000000-0000-0000-0000-000000000001', 'Lucas Pereira', 'lucas.pereira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-1
  ('e0000000-0000-0000-0000-000000000002', 'Beatriz Santos', 'beatriz.santos', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-2
  ('e0000000-0000-0000-0000-000000000003', 'Rafael Pereira', 'rafael.pereira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-3
  ('e0000000-0000-0000-0000-000000000004', 'Gabriela Oliveira', 'gabriela.oliveira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-4
  ('e0000000-0000-0000-0000-000000000005', 'Mateus Costa', 'mateus.costa', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-5
  ('e0000000-0000-0000-0000-000000000006', 'Isabela Rodrigues', 'isabela.rodrigues', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-6
  ('e0000000-0000-0000-0000-000000000007', 'Pedro Almeida', 'pedro.almeida', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-7
  ('e0000000-0000-0000-0000-000000000008', 'Júlia Ferreira', 'julia.ferreira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-8
  ('e0000000-0000-0000-0000-000000000009', 'Davi Martins', 'davi.martins', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-9
  ('e0000000-0000-0000-0000-000000000010', 'Laura Oliveira', 'laura.oliveira', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-10
  ('e0000000-0000-0000-0000-000000000011', 'Gustavo Costa', 'gustavo.costa', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-11
  ('e0000000-0000-0000-0000-000000000012', 'Sofia Carvalho', 'sofia.carvalho', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-12
  ('e0000000-0000-0000-0000-000000000013', 'Enzo Lima', 'enzo.lima', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-02-03T09:00:00Z', '2026-02-03T09:00:00Z', 'ESTUDANTE'),  -- estudante-13
  ('e0000000-0000-0000-0000-000000000014', 'Manuela Barbosa', 'manuela.barbosa', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-01-15T10:00:00Z', 'ESTUDANTE'),  -- estudante-14
  ('e0000000-0000-0000-0000-000000000015', 'Thiago Nascimento', 'thiago.nascimento', extensions.crypt('senha123', extensions.gen_salt('bf')), true, '2026-01-15T10:00:00Z', '2026-03-20T10:00:00Z', 'ESTUDANTE');  -- estudante-15

insert into public.coordenador (id_usuario) values
  ('c0000000-0000-0000-0000-000000000001');

insert into public.professor (id_usuario, especialidade) values
  ('a0000000-0000-0000-0000-000000000001', 'Matemática');

insert into public.responsavel (id_usuario, telefone) values
  ('b0000000-0000-0000-0000-000000000001', '38999990001'),
  ('b0000000-0000-0000-0000-000000000002', '38999990002'),
  ('b0000000-0000-0000-0000-000000000003', '38999990003'),
  ('b0000000-0000-0000-0000-000000000004', '38999990004'),
  ('b0000000-0000-0000-0000-000000000005', '38999990005'),
  ('b0000000-0000-0000-0000-000000000006', '38999990006'),
  ('b0000000-0000-0000-0000-000000000007', '38999990007'),
  ('b0000000-0000-0000-0000-000000000008', '38999990008'),
  ('b0000000-0000-0000-0000-000000000009', '38999990009'),
  ('b0000000-0000-0000-0000-000000000010', '38999990010'),
  ('b0000000-0000-0000-0000-000000000011', '38999990011'),
  ('b0000000-0000-0000-0000-000000000012', '38999990012');

insert into public.turma (id_turma, nome, serie, ano_letivo, turno) values
  ('d0000000-0000-0000-0000-000000000001', '7º A', '7º ano', 2026, 'MATUTINO'),
  ('d0000000-0000-0000-0000-000000000002', '7º B', '7º ano', 2026, 'VESPERTINO');

insert into public.estudante (id_usuario, matricula, situacao, id_turma, id_responsavel) values
  ('e0000000-0000-0000-0000-000000000001', 2026001, 'ATIVO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000001'),  -- estudante-1: Lucas Pereira
  ('e0000000-0000-0000-0000-000000000002', 2026002, 'ATIVO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000002'),  -- estudante-2: Beatriz Santos
  ('e0000000-0000-0000-0000-000000000003', 2026003, 'INATIVO', 'd0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000001'),  -- estudante-3: Rafael Pereira
  ('e0000000-0000-0000-0000-000000000004', 2026004, 'TRANSFERIDO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000003'),  -- estudante-4: Gabriela Oliveira
  ('e0000000-0000-0000-0000-000000000005', 2026005, 'ATIVO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000004'),  -- estudante-5: Mateus Costa
  ('e0000000-0000-0000-0000-000000000006', 2026006, 'INATIVO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000005'),  -- estudante-6: Isabela Rodrigues
  ('e0000000-0000-0000-0000-000000000007', 2026007, 'TRANSFERIDO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000006'),  -- estudante-7: Pedro Almeida
  ('e0000000-0000-0000-0000-000000000008', 2026008, 'TRANSFERIDO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000007'),  -- estudante-8: Júlia Ferreira
  ('e0000000-0000-0000-0000-000000000009', 2026009, 'TRANSFERIDO', 'd0000000-0000-0000-0000-000000000001', 'b0000000-0000-0000-0000-000000000008'),  -- estudante-9: Davi Martins
  ('e0000000-0000-0000-0000-000000000010', 2026010, 'ATIVO', 'd0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000003'),  -- estudante-10: Laura Oliveira
  ('e0000000-0000-0000-0000-000000000011', 2026011, 'TRANSFERIDO', 'd0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000004'),  -- estudante-11: Gustavo Costa
  ('e0000000-0000-0000-0000-000000000012', 2026012, 'ATIVO', 'd0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000009'),  -- estudante-12: Sofia Carvalho
  ('e0000000-0000-0000-0000-000000000013', 2026013, 'INATIVO', 'd0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000010'),  -- estudante-13: Enzo Lima
  ('e0000000-0000-0000-0000-000000000014', 2026014, 'INATIVO', 'd0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000011'),  -- estudante-14: Manuela Barbosa
  ('e0000000-0000-0000-0000-000000000015', 2026015, 'INATIVO', 'd0000000-0000-0000-0000-000000000002', 'b0000000-0000-0000-0000-000000000012');  -- estudante-15: Thiago Nascimento

insert into public.professor_turma (id_professor, id_turma) values
  ('a0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001'),
  ('a0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000002');

insert into public.etapa (id_etapa, nome, inicio, termino) values
  ('f0000000-0000-0000-0000-000000000001', '1º Bimestre', '2026-02-02', '2026-04-17');

insert into public.atitude (id_atitude, nome) values
  ('0a000000-0000-0000-0000-000000000001', 'Chega no horário'),
  ('0a000000-0000-0000-0000-000000000002', 'Respeita os colegas'),
  ('0a000000-0000-0000-0000-000000000003', 'Participa das aulas');

insert into public.criterio (id_criterio, nome, id_coordenador) values
  ('0c000000-0000-0000-0000-000000000001', 'Pontualidade', 'c0000000-0000-0000-0000-000000000001'),
  ('0c000000-0000-0000-0000-000000000002', 'Convivência', 'c0000000-0000-0000-0000-000000000001');

insert into public.criterio_atitude (id_criterio, id_atitude) values
  ('0c000000-0000-0000-0000-000000000001', '0a000000-0000-0000-0000-000000000001'),
  ('0c000000-0000-0000-0000-000000000002', '0a000000-0000-0000-0000-000000000002'),
  ('0c000000-0000-0000-0000-000000000002', '0a000000-0000-0000-0000-000000000003');

insert into public.autoavaliacao (id_autoavaliacao, data, texto, id_etapa, id_estudante, id_turma) values
  ('0d000000-0000-0000-0000-000000000001', '2026-04-10', 'Acho que melhorei na pontualidade.',
   'f0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001');

insert into public.nota_autoavaliacao (id_criterio, id_autoavaliacao, valor) values
  ('0c000000-0000-0000-0000-000000000001', '0d000000-0000-0000-0000-000000000001', 4),
  ('0c000000-0000-0000-0000-000000000002', '0d000000-0000-0000-0000-000000000001', 5);

insert into public.avaliacao (id_avaliacao, data, observacao, id_etapa, id_estudante, id_professor, id_turma) values
  ('0e000000-0000-0000-0000-000000000001', '2026-04-12', 'Boa evolução ao longo do bimestre.',
   'f0000000-0000-0000-0000-000000000001', 'e0000000-0000-0000-0000-000000000001', 'a0000000-0000-0000-0000-000000000001', 'd0000000-0000-0000-0000-000000000001');

insert into public.nota_avaliacao (id_criterio, id_avaliacao, valor) values
  ('0c000000-0000-0000-0000-000000000001', '0e000000-0000-0000-0000-000000000001', 3),
  ('0c000000-0000-0000-0000-000000000002', '0e000000-0000-0000-0000-000000000001', 5);