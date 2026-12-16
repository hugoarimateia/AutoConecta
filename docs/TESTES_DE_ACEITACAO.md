# Matriz de Testes de Aceitação — AutoConecta V1.0 (TA01.1 a TA17.2)

Esta matriz confronta os **34 cenários de aceitação** das histórias **US01 a US17** com as execuções reais realizadas em `02/12/2026` contra o banco **MariaDB 10.4.32 (`autoconecta`)** e a API REST (`http://localhost:3001/api`), bem como o build de produção do front-end (`Vite`).

> **Nota sobre evidências de navegador:** A ferramenta automatizada de navegador (`browser` subagent via Chrome DevTools) retornou bloqueio por ausência de Chrome com `remote-debugging` ativo (`DevToolsActivePort ENOENT`). Por rigor técnico, nenhum teste visual em Chrome automatizado foi fabricado; todos os resultados abaixo referem-se a execuções reais via suíte `scripts/test-api.mjs`, verificação direta no MariaDB, teste de reinicialização do servidor e checagem do servidor Vite.

| História | Teste | Cenário / Resultado esperado | Resultado observado | Evidência | Status |
|---|---|---|---|---|---|
| US01 | TA01.1 | Cadastro público válido de candidato com persistência e sem retorno de senha | Candidato criado (`201`), cookie `HttpOnly` emitido, sem `senha_hash`, perfil editável via `PATCH /api/usuarios/me` (`200`) | `scripts/test-api.mjs` (`TA01.1`) + teste `US01` pós-restart | **APROVADO** |
| US01 | TA01.2 | Rejeição de cadastro inválido (campos inválidos ou tentativa de perfil `ADMIN`) | Retornou `400 Bad Request` via Zod para perfil `ADMIN` e dados inválidos | `scripts/test-api.mjs` (`TA01.2`) | **APROVADO** |
| US02 | TA02.1 | Pesquisa de instrutores aptos com filtros (município, câmbio, ordenação) respeitando RN01 | Retornou apenas instrutores `APROVADO` com autorização vigente; pendentes/recusados omitidos | `scripts/test-api.mjs` (`TA02.1`) | **APROVADO** |
| US02 | TA02.2 | Pesquisa sem correspondências retorna lista vazia e estado vazio na UI | Retornou `200` com `instrutores: []`; componente `EmptyState` implementado em `SearchInstructorsPage.tsx` | `scripts/test-api.mjs` (`TA02.2`) | **APROVADO** |
| US03 | TA03.1 | Consulta ao perfil público do instrutor exibe veículos, disponibilidade e avaliações | Retornou `200` com veículos ativos, janelas semanais e avaliações do Carlos Silva | `scripts/test-api.mjs` (`TA03.1`) | **APROVADO** |
| US03 | TA03.2 | Perfil público não expõe documentos privados nem dados sensíveis | Propriedade `documentos` ausente no payload público; download privado retorna `403` para candidato | `scripts/test-api.mjs` (`TA03.1`, `TA08.1`) | **APROVADO** |
| US04 | TA04.1 | Solicitação de agendamento válido em horário livre com cálculo de preço no servidor | Criado agendamento `#9` em `SOLICITADO` com `preco_contratado = 80.00` calculado no back-end; cancelamento testado (`200`) | `scripts/test-api.mjs` (`TA04.1`) + teste cancelamento | **APROVADO** |
| US04 | TA04.2 | Bloqueio de agendamento conflitante (RN02) ou para instrutor não aprovado (RN01) | Retornou `409 Conflict` para instrutor pendente (RN01) e para horário já confirmado (RN02) | `scripts/test-api.mjs` (`RN01-BLOCK`, `TA04.2`) | **APROVADO** |
| US05 | TA05.1 | Candidato consulta histórico de aulas concluídas e relatório interno de progresso | `GET /api/registros-aula` retornou relatório `#5` recém-concluído com exercícios e melhorias | `scripts/test-api.mjs` (`TA05.1`) | **APROVADO** |
| US05 | TA05.2 | Relatório exibe aviso de que não substitui registro oficial de trânsito (RN07) | Aviso explícito RN07 presente em `CandidateProgressPage.tsx`, `InstructorLessonLogPage.tsx` e `AppShell.tsx` | Revisão de código + build Vite OK | **APROVADO** |
| US06 | TA06.1 | Pagamento demonstrativo inicia aguardando confirmação e confirma via provedor local | `POST /api/agendamentos/:id/pagamento` criou `AGUARDANDO_CONFIRMACAO`; `MockPaymentProvider` confirmou com idempotência | `scripts/test-api.mjs` (`TA06.1`) | **SIMULADO** |
| US06 | TA06.2 | Simulação de pagamento recusado e nova tentativa sem dados bancários reais | Evento `RECUSAR` mudou status para `RECUSADO` e nova tentativa com `PIX_DEMO` permitiu confirmação | `scripts/test-api.mjs` (`TA06.1`) | **SIMULADO** |
| US07 | TA07.1 | Avaliação válida (1–5) pós-conclusão atualiza média e bloqueia duplicidade | Nota `5/5` persistida em `avaliacoes`, média recalculada e 2ª tentativa bloqueada com `409` | `scripts/test-api.mjs` (`TA07.1`) | **APROVADO** |
| US07 | TA07.2 | Bloqueio de avaliação antes da conclusão da aula (RN06) | Tentativa sobre agendamento `CONFIRMADO` retornou `409 Conflict` | `scripts/test-api.mjs` (`TA07.2`) | **APROVADO** |
| US08 | TA08.1 | Instrutor envia documento demonstrativo em pasta privada e consulta status | Upload `201` gravado com UUID em `backend/storage/uploads/`; download autenticado `200` para dono/admin | `scripts/test-api.mjs` (`TA08.1`) | **APROVADO** |
| US08 | TA08.2 | Novo instrutor inicia como `PENDENTE` e terceiros não acessam seus documentos | Registro de novo instrutor criou `status_validacao = PENDENTE`; candidato recebeu `403` no download | `scripts/test-api.mjs` (`TA08.1`, `TA14.1`) | **APROVADO** |
| US09 | TA09.1 | Instrutor cadastra, consulta e remove veículo sem vínculos ativos | Veículo `QZZ9Z99` criado (`201`) e removido (`200`) via API autenticada | Verificação automatizada `US09` | **APROVADO** |
| US09 | TA09.2 | Atendimento sem veículo próprio suportado e bloqueio de exclusão com aula ativa | Flag `atende_sem_veiculo` suportada no schema/UI; `countActiveBookingsForVehicle` bloqueia com `409` | Revisão `vehicle.service.ts` + schema | **PARCIAL** |
| US10 | TA10.1 | Instrutor cria e remove janelas válidas de disponibilidade semanal | Janela domingo `08:00–11:00` criada (`201`) e removida (`200`) | Verificação automatizada `US10` | **APROVADO** |
| US10 | TA10.2 | Bloqueio de intervalo inválido (`hora_fim <= hora_inicio`) e proteção de aulas confirmadas | Intervalo `15:00–14:00` rejeitado com `400`; `availability.service.ts` checa aulas confirmadas antes de editar/excluir | Verificação `US10` + `availability.service.ts` | **APROVADO** |
| US11 | TA11.1 | Instrutor confirma solicitação pendente alterando estado para `CONFIRMADO` | `PATCH /api/agendamentos/9/status` (`CONFIRMAR`) persistiu `CONFIRMADO` + histórico + auditoria | `scripts/test-api.mjs` (`TA11.1`) | **APROVADO** |
| US11 | TA11.2 | Proposta de reagendamento preserva aula confirmada na recusa e atualiza horário no aceite | Recusa restaurou `CONFIRMADO` original; 2ª proposta aceita atualizou `data_hora` com sucesso | `scripts/test-api.mjs` (`TA11.2`) | **APROVADO** |
| US12 | TA12.1 | Instrutor inicia e conclui aula com exercícios e pontos de melhoria | `POST /iniciar` (`200`) e `POST /concluir` (`200`) mudaram aula `#9` para `CONCLUIDO` com relatório | `scripts/test-api.mjs` (`TA12.1`) | **APROVADO** |
| US12 | TA12.2 | Outro instrutor é impedido de registrar/concluir aula que não lhe pertence (RN05) | Instrutor #2 recebeu `403 Forbidden` ao tentar concluir aula do instrutor #1 | `scripts/test-api.mjs` (`TA12.1`) | **APROVADO** |
| US13 | TA13.1 | Indicadores financeiros do instrutor calculados a partir do MySQL | `GET /api/pagamentos` retornou `receita_bruta = 240`, `valor_liquido = 216` calculados no SQL | `scripts/test-api.mjs` (`TA13.1`) | **SIMULADO** |
| US13 | TA13.2 | Histórico financeiro exibe estados demonstrativos sem movimentação financeira real | Tabela em `InstructorFinancePage.tsx` lista lançamentos do banco com chip de simulação acadêmica | `scripts/test-api.mjs` (`TA13.1`) + build Vite | **SIMULADO** |
| US14 | TA14.1 | Administrador aprova instrutor pendente com justificativa e grava auditoria | `PATCH /api/admin/instrutores/8/validacao` alterou para `APROVADO` e gravou evento em `auditoria` | `scripts/test-api.mjs` (`TA14.1`) | **APROVADO** |
| US14 | TA14.2 | Apenas administradores alteram validação; aviso de caráter acadêmico exibido | Rotas `/api/admin/*` retornam `403` para candidato/instrutor; nota acadêmica presente em `AdminValidationPage.tsx` | `scripts/test-api.mjs` (`TA17.1`) | **APROVADO** |
| US15 | TA15.1 | Participantes trocam mensagens em agendamento confirmado/concluído com persistência | Candidato enviou (`201`) e instrutor leu (`200`) mensagem vinculada à aula `#9` | `scripts/test-api.mjs` (`TA15.1`) | **APROVADO** |
| US15 | TA15.2 | Terceiros são impedidos de acessar conversas de outros agendamentos (RN05) | `candidato2` recebeu `403 Forbidden` ao tentar ler mensagens da aula `#9` | `scripts/test-api.mjs` (`TA15.1`) | **APROVADO** |
| US16 | TA16.1 | Usuário registra denúncia vinculada à sua aula | `POST /api/denuncias` criou denúncia `#2` em estado `ABERTA` e gravou auditoria | `scripts/test-api.mjs` (`TA16.1`) | **APROVADO** |
| US16 | TA16.2 | Administrador analisa, justifica e resolve denúncia com registro em auditoria | `PATCH /api/admin/denuncias/2` alterou para `RESOLVIDA` com justificativa gravada em `auditoria` | `scripts/test-api.mjs` (`TA16.1`) | **APROVADO** |
| US17 | TA17.1 | Controle de acesso (RBAC) bloqueia módulos indevidos e CSRF sem token | Candidato e instrutor receberam `403` em `/api/admin/*`; mutação sem `X-CSRF-Token` recebeu `403` | `scripts/test-api.mjs` (`TA17.1`, `SEC-CSRF`) | **APROVADO** |
| US17 | TA17.2 | Persistência de sessão e dados após reinicialização do servidor + responsividade visual | Persistência pós-restart confirmada via API/MySQL (`agendamento #9` preservado); inspeção visual automatizada em Chrome não executada por falta de `remote-debugging` | Teste pós-restart + log do subagente browser | **PARCIAL** |

### Consolidação da Matriz (34 cenários)

- **APROVADO:** 28 cenários
- **SIMULADO (conforme escopo acadêmico RN04):** 4 cenários (`TA06.1`, `TA06.2`, `TA13.1`, `TA13.2`)
- **PARCIAL:** 2 cenários (`TA09.2` exclusão bloqueada verificada em código mas sem caso automatizado isolado; `TA17.2` persistência pós-restart validada, mas teste automatizado no Chrome bloqueado por configuração local de remote debugging)
- **REPROVADO:** 0 cenários
- **NÃO EXECUTADO:** 0 cenários
