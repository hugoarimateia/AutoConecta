import fs from 'node:fs';
import path from 'node:path';
import bcrypt from 'bcryptjs';
import { withTransaction } from '../config/database';
import { env } from '../config/env';
import { assertSafeDatabaseTarget } from './db-guard';

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function formatSqlDate(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function formatFortalezaTimestamp(date: Date, hour = 9, min = 0): string {
  return `${formatSqlDate(date)}T${pad2(hour)}:${pad2(min)}:00-03:00`;
}

function addDays(base: Date, days: number): Date {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function nextWeekday(base: Date, targetWeekday: number, minDaysAhead = 1): Date {
  for (let i = minDaysAhead; i <= 14; i += 1) {
    const d = addDays(base, i);
    if (d.getDay() === targetWeekday) {
      return d;
    }
  }
  return addDays(base, minDaysAhead);
}

function ensureDemoDocument(fileName: string, content: string): { relativeKey: string; size: number } {
  const relativeKey = `demo/${fileName}`;
  const fullPath = path.join(env.DEMO_DOCS_DIR, fileName);
  fs.mkdirSync(path.dirname(fullPath), { recursive: true });
  if (!fs.existsSync(fullPath)) {
    fs.writeFileSync(fullPath, content, 'utf-8');
  }
  return { relativeKey, size: Buffer.byteLength(content, 'utf-8') };
}

export async function runSeed(): Promise<void> {
  assertSafeDatabaseTarget('db:seed', env.DATABASE_URL);
  if (env.APP_ENV === 'production' || (!process.env.APP_ENV && env.NODE_ENV === 'production')) {
    throw new Error('[DB:SEED] Operação bloqueada: seed não pode ser executado em produção.');
  }
  if (!env.DEMO_MODE) {
    throw new Error('[DB:SEED] Operação bloqueada: DEMO_MODE deve estar ativo para executar o seed.');
  }

  const fallbackPassword = process.env.DEMO_SEED_PASSWORD;
  const adminPassword = process.env.DEMO_ADMIN_PASSWORD || fallbackPassword;
  const candidatePassword = process.env.DEMO_CANDIDATE_PASSWORD || fallbackPassword;
  const instructorPassword = process.env.DEMO_INSTRUCTOR_PASSWORD || fallbackPassword;

  if (
    !adminPassword ||
    adminPassword.length < 8 ||
    !candidatePassword ||
    candidatePassword.length < 8 ||
    !instructorPassword ||
    instructorPassword.length < 8
  ) {
    throw new Error(
      '[DB:SEED] Defina DEMO_ADMIN_PASSWORD, DEMO_CANDIDATE_PASSWORD e DEMO_INSTRUCTOR_PASSWORD (>= 8 caracteres; ou DEMO_SEED_PASSWORD legado) antes de executar o seed.'
    );
  }

  const [adminPassHash, candidatePassHash, instructorPassHash] = await Promise.all([
    bcrypt.hash(adminPassword, 10),
    bcrypt.hash(candidatePassword, 10),
    bcrypt.hash(instructorPassword, 10),
  ]);
  const today = new Date();
  const validadeFutura = formatSqlDate(addDays(today, 365));
  const validadeFutura2 = formatSqlDate(addDays(today, 540));

  await withTransaction(async (conn) => {
    async function upsertUser(data: {
      nome: string;
      email: string;
      telefone: string;
      municipio: string;
      uf: string;
      perfil: 'CANDIDATO' | 'INSTRUTOR' | 'ADMIN';
    }): Promise<number> {
      const targetPassHash =
        data.perfil === 'ADMIN'
          ? adminPassHash
          : data.perfil === 'INSTRUTOR'
          ? instructorPassHash
          : candidatePassHash;

      const resetDemoPasswords = process.env.RESET_DEMO_PASSWORDS === 'true';
      const existing = await conn.query<{ id: number }>(
        'SELECT id FROM usuarios WHERE LOWER(email) = LOWER($1) LIMIT 1',
        [data.email]
      );
      if (existing.length > 0) {
        const id = Number(existing[0].id);
        if (resetDemoPasswords) {
          await conn.execute(
            `UPDATE usuarios
                SET nome = $1, telefone = $2, municipio = $3, uf = $4, perfil = $5, senha_hash = $6, status_conta = 'ATIVO'
              WHERE id = $7`,
            [data.nome, data.telefone, data.municipio, data.uf, data.perfil, targetPassHash, id]
          );
        } else {
          // Preserva senha_hash existente para nunca sobrescrever credenciais já padronizadas em homologação
          await conn.execute(
            `UPDATE usuarios
                SET nome = $1, telefone = $2, municipio = $3, uf = $4, perfil = $5, status_conta = 'ATIVO'
              WHERE id = $6`,
            [data.nome, data.telefone, data.municipio, data.uf, data.perfil, id]
          );
        }
        return id;
      }
      const res = await conn.execute(
        `INSERT INTO usuarios (nome, email, senha_hash, telefone, municipio, uf, perfil, status_conta)
         VALUES ($1, $2, $3, $4, $5, $6, $7, 'ATIVO')
         RETURNING id`,
        [data.nome, data.email, targetPassHash, data.telefone, data.municipio, data.uf, data.perfil]
      );
      return res.insertId;
    }

    const adminUserId = await upsertUser({
      nome: 'Administrador AutoConecta',
      email: 'admin@autoconecta.test',
      telefone: '(83) 99900-0001',
      municipio: 'Patos',
      uf: 'PB',
      perfil: 'ADMIN',
    });

    const cand1UserId = await upsertUser({
      nome: 'João Henrique Almeida',
      email: 'candidato@autoconecta.test',
      telefone: '(83) 99911-2233',
      municipio: 'Patos',
      uf: 'PB',
      perfil: 'CANDIDATO',
    });

    const cand2UserId = await upsertUser({
      nome: 'Ana Paula Ferreira',
      email: 'candidato2@autoconecta.test',
      telefone: '(83) 99922-3344',
      municipio: 'Campina Grande',
      uf: 'PB',
      perfil: 'CANDIDATO',
    });

    async function upsertCandidato(
      usuarioId: number,
      objetivo: string,
      categoria: string
    ): Promise<number> {
      const existing = await conn.query<{ id: number }>(
        'SELECT id FROM candidatos WHERE usuario_id = $1 LIMIT 1',
        [usuarioId]
      );
      if (existing.length > 0) {
        return Number(existing[0].id);
      }
      const res = await conn.execute(
        `INSERT INTO candidatos (usuario_id, objetivo, categoria) VALUES ($1, $2, $3) RETURNING id`,
        [usuarioId, objetivo, categoria]
      );
      return res.insertId;
    }

    const cand1Id = await upsertCandidato(cand1UserId, 'PRIMEIRA_HABILITACAO', 'B');
    const cand2Id = await upsertCandidato(cand2UserId, 'REFORCO_EXAME_PRATICO', 'B');

    const instrutoresData = [
      {
        nome: 'Carlos Silva',
        email: 'instrutor@autoconecta.test',
        telefone: '(83) 99801-1001',
        municipio: 'Patos',
        uf: 'PB',
        status_validacao: 'APROVADO',
        preco_hora: 80.0,
        regiao_atuacao: 'Centro, Belo Horizonte e Brasília — Patos/PB',
        bio: 'Instrutor prático credenciado com foco em primeira habilitação, saída em aclive, baliza e direção defensiva urbana.',
        autorizacao_numero: 'DEMO-PB-2026-001',
        autorizacao_validade: validadeFutura,
        justificativa_validacao: 'Documentação demonstrativa verificada em conformidade acadêmica.',
        atende_sem_veiculo: false,
        latitude: -7.0244,
        longitude: -37.277,
        veiculo: {
          modelo: 'Fiat Argo Drive 1.0',
          ano: 2022,
          placa: 'QFA1A21',
          cambio: 'MANUAL',
          documento_info: 'CRLV demonstrativo regular e duplo comando verificado',
        },
      },
      {
        nome: 'Diego Andrade',
        email: 'instrutor2@autoconecta.test',
        telefone: '(83) 99802-1002',
        municipio: 'Patos',
        uf: 'PB',
        status_validacao: 'APROVADO',
        preco_hora: 95.0,
        regiao_atuacao: 'Salgadinho, Jatobá e Centro — Patos/PB',
        bio: 'Especialista em veículos automáticos, retomada da direção para habilitados e percurso de exame prático.',
        autorizacao_numero: 'DEMO-PB-2026-002',
        autorizacao_validade: validadeFutura,
        justificativa_validacao: 'Credencial demonstrativa aprovada.',
        atende_sem_veiculo: false,
        latitude: -7.0189,
        longitude: -37.2845,
        veiculo: {
          modelo: 'Hyundai HB20 Comfort',
          ano: 2023,
          placa: 'QFB2B22',
          cambio: 'AUTOMATICO',
          documento_info: 'CRLV demonstrativo 2026 em dia',
        },
      },
      {
        nome: 'Mariana Costa',
        email: 'instrutor3@autoconecta.test',
        telefone: '(83) 99803-1003',
        municipio: 'Campina Grande',
        uf: 'PB',
        status_validacao: 'APROVADO',
        preco_hora: 85.0,
        regiao_atuacao: 'Prata, Catolé e Centro — Campina Grande/PB',
        bio: 'Aulas práticas pacientes e estruturadas para exame prático, estacionamento e trânsito intenso.',
        autorizacao_numero: 'DEMO-PB-2026-003',
        autorizacao_validade: validadeFutura2,
        justificativa_validacao: 'Documentação demonstrativa validada.',
        atende_sem_veiculo: false,
        latitude: -7.2306,
        longitude: -35.8811,
        veiculo: {
          modelo: 'Volkswagen Polo Track',
          ano: 2023,
          placa: 'QFC3C23',
          cambio: 'MANUAL',
          documento_info: 'CRLV demonstrativo regular',
        },
      },
      {
        nome: 'Roberto Almeida',
        email: 'instrutor4@autoconecta.test',
        telefone: '(83) 99804-1004',
        municipio: 'João Pessoa',
        uf: 'PB',
        status_validacao: 'APROVADO',
        preco_hora: 100.0,
        regiao_atuacao: 'Manaíra, Tambaú e Bancários — João Pessoa/PB',
        bio: 'Treinamento em vias expressas, direção defensiva e adaptação para veículos automáticos.',
        autorizacao_numero: 'DEMO-PB-2026-004',
        autorizacao_validade: validadeFutura2,
        justificativa_validacao: 'Documentação demonstrativa validada.',
        atende_sem_veiculo: false,
        latitude: -7.1195,
        longitude: -34.845,
        veiculo: {
          modelo: 'Toyota Yaris Hatch XL',
          ano: 2024,
          placa: 'QFD4D24',
          cambio: 'AUTOMATICO',
          documento_info: 'CRLV demonstrativo 2026',
        },
      },
      {
        nome: 'Fernanda Oliveira',
        email: 'instrutor5@autoconecta.test',
        telefone: '(83) 99805-1005',
        municipio: 'Campina Grande',
        uf: 'PB',
        status_validacao: 'APROVADO',
        preco_hora: 75.0,
        regiao_atuacao: 'Bodocongó, Universitário e Centro — Campina Grande/PB',
        bio: 'Atende com veículo próprio manual ou no veículo do aluno habilitado para aprimoramento.',
        autorizacao_numero: 'DEMO-PB-2026-005',
        autorizacao_validade: validadeFutura,
        justificativa_validacao: 'Documentação demonstrativa validada.',
        atende_sem_veiculo: true,
        latitude: -7.2165,
        longitude: -35.9102,
        veiculo: {
          modelo: 'Chevrolet Onix LT 1.0',
          ano: 2022,
          placa: 'QFE5E25',
          cambio: 'MANUAL',
          documento_info: 'CRLV demonstrativo em dia',
        },
      },
      {
        nome: 'Rafael Mendes',
        email: 'pendente@autoconecta.test',
        telefone: '(83) 99806-1006',
        municipio: 'Patos',
        uf: 'PB',
        status_validacao: 'PENDENTE',
        preco_hora: 82.0,
        regiao_atuacao: 'Centro e Liberdade — Patos/PB',
        bio: 'Instrutor prático em processo de validação documental na plataforma AutoConecta.',
        autorizacao_numero: 'DEMO-PB-2026-006',
        autorizacao_validade: validadeFutura,
        justificativa_validacao: null,
        atende_sem_veiculo: false,
        latitude: -7.0281,
        longitude: -37.2712,
        veiculo: {
          modelo: 'Renault Kwid Zen',
          ano: 2023,
          placa: 'QFF6F26',
          cambio: 'MANUAL',
          documento_info: 'Aguardando conferência demonstrativa',
        },
      },
      {
        nome: 'Marcos Pereira',
        email: 'recusado@autoconecta.test',
        telefone: '(83) 99807-1007',
        municipio: 'João Pessoa',
        uf: 'PB',
        status_validacao: 'RECUSADO',
        preco_hora: 70.0,
        regiao_atuacao: 'Mangabeira — João Pessoa/PB',
        bio: 'Cadastro demonstrativo com documentação incompleta para validação de regras RN01.',
        autorizacao_numero: 'DEMO-PB-2024-099',
        autorizacao_validade: formatSqlDate(addDays(today, -30)),
        justificativa_validacao:
          'Autorização demonstrativa vencida. Necessário reenviar credencial atualizada.',
        atende_sem_veiculo: false,
        latitude: -7.1712,
        longitude: -34.8415,
        veiculo: null,
      },
    ];

    const instructorIds: Record<
      string,
      { userId: number; instrutorId: number; veiculoId: number | null }
    > = {};

    for (const item of instrutoresData) {
      const userId = await upsertUser({
        nome: item.nome,
        email: item.email,
        telefone: item.telefone,
        municipio: item.municipio,
        uf: item.uf,
        perfil: 'INSTRUTOR',
      });

      const existingInst = await conn.query<{ id: number }>(
        'SELECT id FROM instrutores WHERE usuario_id = $1 LIMIT 1',
        [userId]
      );

      let instrutorId: number;
      if (existingInst.length > 0) {
        instrutorId = Number(existingInst[0].id);
        await conn.execute(
          `UPDATE instrutores
              SET status_validacao = $1, preco_hora = $2, regiao_atuacao = $3, bio = $4,
                  autorizacao_numero = $5, autorizacao_validade = $6, justificativa_validacao = $7,
                  validado_por = $8, validado_em = $9, atende_sem_veiculo = $10, latitude = $11, longitude = $12
            WHERE id = $13`,
          [
            item.status_validacao,
            item.preco_hora,
            item.regiao_atuacao,
            item.bio,
            item.autorizacao_numero,
            item.autorizacao_validade,
            item.justificativa_validacao,
            item.status_validacao === 'PENDENTE' ? null : adminUserId,
            item.status_validacao === 'PENDENTE'
              ? null
              : formatFortalezaTimestamp(addDays(today, -2), 14, 0),
            item.atende_sem_veiculo,
            item.latitude,
            item.longitude,
            instrutorId,
          ]
        );
      } else {
        const res = await conn.execute(
          `INSERT INTO instrutores
             (usuario_id, status_validacao, preco_hora, regiao_atuacao, bio, autorizacao_numero,
              autorizacao_validade, justificativa_validacao, validado_por, validado_em,
              aceita_solicitacoes, atende_sem_veiculo, latitude, longitude)
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, TRUE, $11, $12, $13)
           RETURNING id`,
          [
            userId,
            item.status_validacao,
            item.preco_hora,
            item.regiao_atuacao,
            item.bio,
            item.autorizacao_numero,
            item.autorizacao_validade,
            item.justificativa_validacao,
            item.status_validacao === 'PENDENTE' ? null : adminUserId,
            item.status_validacao === 'PENDENTE'
              ? null
              : formatFortalezaTimestamp(addDays(today, -2), 14, 0),
            item.atende_sem_veiculo,
            item.latitude,
            item.longitude,
          ]
        );
        instrutorId = res.insertId;
      }

      let veiculoId: number | null = null;
      if (item.veiculo) {
        const existingVeh = await conn.query<{ id: number }>(
          'SELECT id FROM veiculos WHERE placa = $1 LIMIT 1',
          [item.veiculo.placa]
        );
        if (existingVeh.length > 0) {
          veiculoId = Number(existingVeh[0].id);
        } else {
          const vRes = await conn.execute(
            `INSERT INTO veiculos (instrutor_id, modelo, ano, placa, cambio, documento_info, ativo)
             VALUES ($1, $2, $3, $4, $5, $6, TRUE)
             RETURNING id`,
            [
              instrutorId,
              item.veiculo.modelo,
              item.veiculo.ano,
              item.veiculo.placa,
              item.veiculo.cambio,
              item.veiculo.documento_info,
            ]
          );
          veiculoId = vRes.insertId;
        }
      }

      const existingDocs = await conn.query<{ id: number }>(
        'SELECT id FROM documentos_instrutor WHERE instrutor_id = $1',
        [instrutorId]
      );
      if (existingDocs.length === 0) {
        const slug = item.email.split('@')[0];
        const credFile = ensureDemoDocument(
          `${slug}_credencial_demo.txt`,
          `DOCUMENTO FICTICIO DE DEMONSTRACAO ACADEMICA (UEPB - AutoConecta)\n` +
            `Instrutor: ${item.nome}\n` +
            `Numero Demonstrativo: ${item.autorizacao_numero}\n` +
            `Validade Demonstrativa: ${item.autorizacao_validade}\n` +
            `Aviso: Documento meramente ilustrativo sem validade oficial perante orgaos de transito.\n`
        );
        const cnhFile = ensureDemoDocument(
          `${slug}_cnh_demo.txt`,
          `CNH PROFISSIONAL FICTICIA (AMBIENTE ACADEMICO AUTOCONECTA)\n` +
            `Titular: ${item.nome}\n` +
            `Categoria: B / EAR (Demonstrativo)\n` +
            `Municipio: ${item.municipio} - ${item.uf}\n`
        );

        const docStatus =
          item.status_validacao === 'APROVADO'
            ? 'APROVADO'
            : item.status_validacao === 'RECUSADO'
            ? 'RECUSADO'
            : 'PENDENTE';

        await conn.execute(
          `INSERT INTO documentos_instrutor
             (instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mime_type, tamanho_bytes, observacao_admin)
           VALUES ($1, 'CREDENCIAL_INSTRUTOR', $2, $3, $4, $5, 'text/plain', $6, $7)`,
          [
            instrutorId,
            docStatus,
            `credencial_${slug}_demo.txt`,
            `${slug}_credencial_demo.txt`,
            credFile.relativeKey,
            credFile.size,
            item.justificativa_validacao,
          ]
        );
        await conn.execute(
          `INSERT INTO documentos_instrutor
             (instrutor_id, tipo, status, nome_original, nome_armazenado, caminho_privado, mime_type, tamanho_bytes, observacao_admin)
           VALUES ($1, 'CNH_PROFISSIONAL', $2, $3, $4, $5, 'text/plain', $6, $7)`,
          [
            instrutorId,
            docStatus,
            `cnh_${slug}_demo.txt`,
            `${slug}_cnh_demo.txt`,
            cnhFile.relativeKey,
            cnhFile.size,
            item.justificativa_validacao,
          ]
        );
      }

      const existingDisp = await conn.query<{ id: number }>(
        'SELECT id FROM disponibilidades WHERE instrutor_id = $1',
        [instrutorId]
      );
      if (existingDisp.length === 0) {
        const dias = [1, 2, 3, 4, 5, 6];
        for (const dia of dias) {
          await conn.execute(
            `INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, regiao_atendimento, ativo)
             VALUES ($1, $2, '08:00:00', '12:00:00', $3, TRUE)`,
            [instrutorId, dia, item.regiao_atuacao]
          );
          if (dia <= 5) {
            await conn.execute(
              `INSERT INTO disponibilidades (instrutor_id, dia_semana, hora_inicio, hora_fim, regiao_atendimento, ativo)
               VALUES ($1, $2, '14:00:00', '18:00:00', $3, TRUE)`,
              [instrutorId, dia, item.regiao_atuacao]
            );
          }
        }
      }

      instructorIds[item.email] = { userId, instrutorId, veiculoId };
    }

    const existingAgend = await conn.query<{ total: number }>(
      'SELECT COUNT(*)::int AS total FROM agendamentos'
    );

    if (Number(existingAgend[0].total) === 0) {
      const carlos = instructorIds['instrutor@autoconecta.test'];
      const diego = instructorIds['instrutor2@autoconecta.test'];
      const mariana = instructorIds['instrutor3@autoconecta.test'];
      const roberto = instructorIds['instrutor4@autoconecta.test'];

      const pastDay1 = addDays(today, -6);
      const pastDay2 = addDays(today, -3);
      const pastDay3 = addDays(today, -1);
      const futureDay1 = nextWeekday(today, 2, 1);
      const futureDay2 = nextWeekday(today, 4, 1);
      const futureDay3 = nextWeekday(today, 5, 2);
      const futureDay4 = nextWeekday(today, 1, 2);

      const ag1 = await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status)
         VALUES ($1, $2, $3, $4, $5, 60, 'AULA_AVULSA', 'Praça Getúlio Vargas, Centro — Patos/PB', 80.00, 'CONCLUIDO')
         RETURNING id`,
        [
          cand1Id,
          carlos.instrutorId,
          carlos.veiculoId,
          formatFortalezaTimestamp(pastDay1, 9, 0),
          formatFortalezaTimestamp(pastDay1, 10, 0),
        ]
      );
      await conn.execute(
        `INSERT INTO pagamentos
           (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
            meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
         VALUES ($1, 80.00, 8.00, 72.00, 10.00, 'PIX_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-001', TRUE, $2)`,
        [ag1.insertId, formatFortalezaTimestamp(pastDay1, 8, 45)]
      );
      await conn.execute(
        `INSERT INTO registros_aula
           (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, observacoes, concluido_em)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          ag1.insertId,
          formatFortalezaTimestamp(pastDay1, 9, 2),
          formatFortalezaTimestamp(pastDay1, 10, 2),
          'Controle da embreagem, saída em aclive, troca de 1ª para 2ª e 3ª marcha em via residencial.',
          'Praticar retomadas mais suaves em lombadas e checagem antecipada dos retrovisores.',
          'Excelente evolução na primeira aula prática.',
          formatFortalezaTimestamp(pastDay1, 10, 5),
        ]
      );
      await conn.execute(
        `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
         VALUES ($1, $2, $3, 5, 'Explicações muito claras, paciência nas manobras e ótima didática.')`,
        [ag1.insertId, cand1Id, carlos.instrutorId]
      );
      await conn.execute(
        `INSERT INTO historico_agendamentos (agendamento_id, usuario_id, status_anterior, status_novo, data_hora_nova, observacao)
         VALUES ($1, $2, NULL, 'SOLICITADO', $3, 'Solicitação inicial de aula prática.'),
                ($4, $5, 'SOLICITADO', 'CONFIRMADO', $6, 'Confirmado pelo instrutor.'),
                ($7, $8, 'CONFIRMADO', 'CONCLUIDO', $9, 'Aula concluída com relatório registrado.')`,
        [
          ag1.insertId,
          cand1UserId,
          formatFortalezaTimestamp(pastDay1, 9, 0),
          ag1.insertId,
          carlos.userId,
          formatFortalezaTimestamp(pastDay1, 9, 0),
          ag1.insertId,
          carlos.userId,
          formatFortalezaTimestamp(pastDay1, 9, 0),
        ]
      );

      const ag2 = await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status)
         VALUES ($1, $2, $3, $4, $5, 60, 'BALIZA_MANOBRAS', 'Av. Solon de Lucena, Centro — Patos/PB', 80.00, 'CONCLUIDO')
         RETURNING id`,
        [
          cand1Id,
          carlos.instrutorId,
          carlos.veiculoId,
          formatFortalezaTimestamp(pastDay2, 14, 0),
          formatFortalezaTimestamp(pastDay2, 15, 0),
        ]
      );
      await conn.execute(
        `INSERT INTO pagamentos
           (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
            meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
         VALUES ($1, 80.00, 8.00, 72.00, 10.00, 'CARTAO_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-002', TRUE, $2)`,
        [ag2.insertId, formatFortalezaTimestamp(pastDay2, 13, 30)]
      );
      await conn.execute(
        `INSERT INTO registros_aula
           (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, observacoes, concluido_em)
         VALUES ($1, $2, $3, $4, $5, $6, $7)`,
        [
          ag2.insertId,
          formatFortalezaTimestamp(pastDay2, 14, 0),
          formatFortalezaTimestamp(pastDay2, 15, 0),
          'Baliza entre cones, estacionamento paralelo e manobra de marcha à ré com alinhamento.',
          'Controlar melhor o tempo de esterçamento do volante na entrada da vaga.',
          'Candidato pronto para intensificar percurso de exame.',
          formatFortalezaTimestamp(pastDay2, 15, 4),
        ]
      );

      const ag3 = await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status)
         VALUES ($1, $2, $3, $4, $5, 60, 'DIRECAO_URBANA', 'Praça Edvaldo Motta, Centro — Patos/PB', 80.00, 'CONFIRMADO')
         RETURNING id`,
        [
          cand1Id,
          carlos.instrutorId,
          carlos.veiculoId,
          formatFortalezaTimestamp(futureDay1, 9, 0),
          formatFortalezaTimestamp(futureDay1, 10, 0),
        ]
      );
      await conn.execute(
        `INSERT INTO pagamentos
           (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
            meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)
         VALUES ($1, 80.00, 8.00, 72.00, 10.00, 'PIX_DEMO', 'AGUARDANDO_CONFIRMACAO', 'MockPaymentProvider', 'MOCK-SEED-003', TRUE)`,
        [ag3.insertId]
      );
      await conn.execute(
        `INSERT INTO mensagens (agendamento_id, remetente_id, conteudo, data_envio)
         VALUES ($1, $2, 'Olá João! Confirmo nosso ponto de encontro na Praça Edvaldo Motta às 09:00.', $3),
                ($4, $5, 'Combinado, professor Carlos! Estarei lá com 10 minutos de antecedência.', $6),
                ($7, $8, 'Perfeito! Vamos treinar percurso urbano e conversões à esquerda.', $9)`,
        [
          ag3.insertId,
          carlos.userId,
          formatFortalezaTimestamp(pastDay3, 16, 10),
          ag3.insertId,
          cand1UserId,
          formatFortalezaTimestamp(pastDay3, 16, 18),
          ag3.insertId,
          carlos.userId,
          formatFortalezaTimestamp(pastDay3, 16, 22),
        ]
      );

      await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status)
         VALUES ($1, $2, $3, $4, $5, 60, 'REFORCO_EXAME', 'Rodoviária Nova, Belo Horizonte — Patos/PB', 80.00, 'SOLICITADO')`,
        [
          cand1Id,
          carlos.instrutorId,
          carlos.veiculoId,
          formatFortalezaTimestamp(futureDay2, 14, 0),
          formatFortalezaTimestamp(futureDay2, 15, 0),
        ]
      );

      const ag5 = await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status)
         VALUES ($1, $2, $3, $4, $5, 60, 'DIRECAO_URBANA', 'Shopping Patos — Patos/PB', 95.00, 'CONCLUIDO')
         RETURNING id`,
        [
          cand2Id,
          diego.instrutorId,
          diego.veiculoId,
          formatFortalezaTimestamp(pastDay2, 10, 0),
          formatFortalezaTimestamp(pastDay2, 11, 0),
        ]
      );
      await conn.execute(
        `INSERT INTO pagamentos
           (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
            meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
         VALUES ($1, 95.00, 9.50, 85.50, 10.00, 'PIX_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-004', TRUE, $2)`,
        [ag5.insertId, formatFortalezaTimestamp(pastDay2, 9, 45)]
      );
      await conn.execute(
        `INSERT INTO registros_aula
           (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, concluido_em)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          ag5.insertId,
          formatFortalezaTimestamp(pastDay2, 10, 0),
          formatFortalezaTimestamp(pastDay2, 11, 0),
          'Adaptação ao câmbio automático, frenagem progressiva e rotatórias.',
          'Manter distância segura em avenidas movimentadas.',
          formatFortalezaTimestamp(pastDay2, 11, 3),
        ]
      );
      await conn.execute(
        `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
         VALUES ($1, $2, $3, 5, 'Carro automático excelente e instrutor muito tranquilo.')`,
        [ag5.insertId, cand2Id, diego.instrutorId]
      );

      const ag6 = await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status)
         VALUES ($1, $2, $3, $4, $5, 60, 'REFORCO_EXAME', 'Parque da Criança, Catolé — Campina Grande/PB', 85.00, 'CONCLUIDO')
         RETURNING id`,
        [
          cand2Id,
          mariana.instrutorId,
          mariana.veiculoId,
          formatFortalezaTimestamp(pastDay3, 8, 0),
          formatFortalezaTimestamp(pastDay3, 9, 0),
        ]
      );
      await conn.execute(
        `INSERT INTO pagamentos
           (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
            meio_pagamento, status, provedor, transacao_externa_id, demonstrativo, confirmado_em)
         VALUES ($1, 85.00, 8.50, 76.50, 10.00, 'BOLETO_DEMO', 'CONFIRMADO', 'MockPaymentProvider', 'MOCK-SEED-005', TRUE, $2)`,
        [ag6.insertId, formatFortalezaTimestamp(pastDay3, 7, 45)]
      );
      await conn.execute(
        `INSERT INTO registros_aula
           (agendamento_id, hora_inicio_real, hora_fim_real, exercicios, pontos_melhoria, concluido_em)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          ag6.insertId,
          formatFortalezaTimestamp(pastDay3, 8, 0),
          formatFortalezaTimestamp(pastDay3, 9, 0),
          'Simulado completo de percurso do exame prático e baliza cronometrada.',
          'Sinalizar antecipadamente em mudanças de faixa.',
          formatFortalezaTimestamp(pastDay3, 9, 2),
        ]
      );
      await conn.execute(
        `INSERT INTO avaliacoes (agendamento_id, candidato_id, instrutor_id, nota, comentario)
         VALUES ($1, $2, $3, 5, 'Simulado muito fiel ao exame prático, me deu bastante confiança!')`,
        [ag6.insertId, cand2Id, mariana.instrutorId]
      );

      await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status, status_anterior,
            data_hora_proposta, data_hora_fim_proposta, proposto_por, motivo_alteracao)
         VALUES ($1, $2, $3, $4, $5, 60, 'RODOVIA', 'Entrada UEPB, Bodocongó — Campina Grande/PB', 85.00,
                 'REAGENDAMENTO_PROPOSTO', 'CONFIRMADO', $6, $7, 'INSTRUTOR',
                 'Ajuste de agenda devido a manutenção preventiva do veículo.')`,
        [
          cand2Id,
          mariana.instrutorId,
          mariana.veiculoId,
          formatFortalezaTimestamp(futureDay3, 9, 0),
          formatFortalezaTimestamp(futureDay3, 10, 0),
          formatFortalezaTimestamp(futureDay4, 15, 0),
          formatFortalezaTimestamp(futureDay4, 16, 0),
        ]
      );

      const ag8 = await conn.execute(
        `INSERT INTO agendamentos
           (candidato_id, instrutor_id, veiculo_id, data_hora, data_hora_fim, duracao_minutos,
            tipo_servico, ponto_encontro, preco_contratado, status)
         VALUES ($1, $2, $3, $4, $5, 60, 'AULA_AVULSA', 'Orla de Tambaú — João Pessoa/PB', 100.00, 'CONFIRMADO')
         RETURNING id`,
        [
          cand2Id,
          roberto.instrutorId,
          roberto.veiculoId,
          formatFortalezaTimestamp(futureDay3, 16, 0),
          formatFortalezaTimestamp(futureDay3, 17, 0),
        ]
      );
      await conn.execute(
        `INSERT INTO pagamentos
           (agendamento_id, valor_total, taxa_plataforma, valor_liquido, percentual_taxa,
            meio_pagamento, status, provedor, transacao_externa_id, demonstrativo)
         VALUES ($1, 100.00, 10.00, 90.00, 10.00, 'CARTAO_DEMO', 'RECUSADO', 'MockPaymentProvider', 'MOCK-SEED-006', TRUE)`,
        [ag8.insertId]
      );

      await conn.execute(`
        UPDATE instrutores i
           SET nota_media = COALESCE(sub.media, 0.00),
               total_avaliacoes = COALESCE(sub.total, 0)
          FROM (
            SELECT instrutor_id, ROUND(AVG(nota), 2) AS media, COUNT(*)::int AS total
              FROM avaliacoes
             GROUP BY instrutor_id
          ) sub
         WHERE sub.instrutor_id = i.id
      `);

      await conn.execute(
        `INSERT INTO denuncias (agendamento_id, autor_id, denunciado_id, motivo, descricao, status)
         VALUES ($1, $2, $3, 'Divergência no ponto de encontro',
                 'Houve um pequeno desencontro no local combinado inicialmente; solicito orientações para padronização de pontos de embarque.',
                 'ABERTA')`,
        [ag1.insertId, cand1UserId, carlos.userId]
      );

      const auditEntries = [
        [
          adminUserId,
          'INSTRUTOR',
          String(carlos.instrutorId),
          'VALIDACAO_APROVADA',
          'Instrutor Carlos Silva aprovado em validação acadêmica.',
        ],
        [
          adminUserId,
          'INSTRUTOR',
          String(diego.instrutorId),
          'VALIDACAO_APROVADA',
          'Instrutor Diego Andrade aprovado em validação acadêmica.',
        ],
        [
          adminUserId,
          'INSTRUTOR',
          String(instructorIds['recusado@autoconecta.test'].instrutorId),
          'VALIDACAO_RECUSADA',
          'Cadastro recusado por autorização demonstrativa vencida.',
        ],
        [
          carlos.userId,
          'AGENDAMENTO',
          String(ag1.insertId),
          'AULA_CONCLUIDA',
          'Aula concluída com relatório pedagógico interno.',
        ],
        [
          cand1UserId,
          'PAGAMENTO',
          'MOCK-SEED-001',
          'PAGAMENTO_CONFIRMADO_DEMO',
          'Pagamento demonstrativo confirmado pelo MockPaymentProvider.',
        ],
        [
          cand1UserId,
          'DENUNCIA',
          '1',
          'DENUNCIA_REGISTRADA',
          'Ocorrência registrada vinculada ao agendamento #1.',
        ],
      ];

      for (const [respId, ent, entId, acao, det] of auditEntries) {
        await conn.execute(
          `INSERT INTO auditoria (responsavel_id, entidade, entidade_id, acao, detalhes, ip_origem)
           VALUES ($1, $2, $3, $4, $5, '127.0.0.1')`,
          [respId, ent, entId, acao, det]
        );
      }
    }
  });

  console.log('[DB:SEED] Dados demonstrativos inseridos/verificados com sucesso no PostgreSQL.');
}

if (require.main === module) {
  runSeed()
    .then(() => process.exit(0))
    .catch((err) => {
      console.error('[DB:SEED] Erro ao executar seed:', err);
      process.exit(1);
    });
}
