# Roteiro de Apresentação Acadêmica — AutoConecta V1.0 (UEPB)

**Duração estimada da demonstração ao vivo:** ~5 minutos  
**Ambiente:** Local (`http://localhost:5173` + API `http://localhost:3001` + MariaDB XAMPP)

---

## 1. Estrutura conceitual da fala (2 minutos antes da demo)

1. **Introdução ao problema:** Candidatos em processo de habilitação ou aperfeiçoamento enfrentam dificuldade para encontrar instrutores práticos confiáveis, comparar preços/câmbio, consultar horários reais e acompanhar sua evolução pedagógica.
2. **Objetivo do AutoConecta:** Plataforma web em três camadas que conecta candidatos e instrutores verificados, com controle de conflitos de agenda, acompanhamento de progresso, comunicação autorizada, pagamentos demonstrativos e governança administrativa auditável.
3. **Tecnologias utilizadas:** React + TypeScript + Vite no front-end; Node.js + Express + TypeScript + Zod + bcryptjs + JWT (`HttpOnly` + CSRF) no back-end; MariaDB/MySQL (XAMPP, engine InnoDB) na camada de dados.
4. **Arquitetura:** Cliente-servidor em 3 camadas com monólito modular organizado em `Routes → Controllers → Services → Repositories`, preparado para migração futura em nuvem via `.env` e abstrações (`PaymentProvider`).
5. **Modelo lógico de dados:** 13 entidades oficiais do documento acadêmico (Figura 19) + tabela auxiliar `historico_agendamentos` (total de 14 tabelas e 23 chaves estrangeiras), com valores monetários em `DECIMAL(10,2)`.

---

## 2. Roteiro prático de demonstração ao vivo (~5 minutos)

> **Preparação antes de abrir o projetor:** execute `iniciar.bat` (ou `npm run dev`), abra `http://localhost:5173` no navegador e, em outra aba opcional, `http://localhost:3001/api/health` para mostrar o status do banco conectado.

### Etapa 1 — Tela de Login e Identidade Visual (~30s)
- **Tela:** `/login`
- **Destacar:** Identidade visual escura (`#101113` / `#1B1C20` / `#FFCA16`), logotipo oficial AutoConecta, autenticação segura com cookie `HttpOnly` e botões demonstrativos locais (senha `AutoConecta@123`).
- **Ação:** Clicar em **Candidato (João)** → **Entrar**.

### Etapa 2 — Fluxo do Candidato: Busca, Perfil e Agendamento (~1m15s)
- **Conta:** `candidato@autoconecta.test`
- **Ordem das telas:**
  1. `/candidato` — Mostrar saudação personalizada, indicadores do banco, mapa local demonstrativo e próxima aula confirmada.
  2. `/candidato/buscar` — Filtrar por município **Patos** e destacar que **Rafael Mendes** (`PENDENTE`) e **Marcos Pereira** (`RECUSADO`) **não aparecem** por causa da **RN01**.
  3. `/candidato/instrutores/1` (Carlos Silva) — Mostrar selo verificado, veículo Fiat Argo Manual, disponibilidade semanal e avaliações (sem vazar documentos privados).
  4. `/candidato/agendar/1` — Escolher data futura, horário livre (validado em tempo real no servidor), informar ponto de encontro e clicar em **Confirmar solicitação** (estado inicial `SOLICITADO`, preço calculado no servidor).
  5. `/candidato/progresso` — Exibir relatório pedagógico interno das aulas concluídas com aviso explícito da **RN07**.
- **Ação:** Clicar em **Sair**.

### Etapa 3 — Fluxo do Instrutor: Confirmação, Aula e Financeiro (~1m15s)
- **Conta:** `instrutor@autoconecta.test` (Carlos Silva)
- **Ordem das telas:**
  1. `/instrutor` — Mostrar selo `Instrutor Verificado`, ganhos líquidos calculados no MySQL e a solicitação recém-criada pelo candidato.
  2. Clicar em **Aceitar** na solicitação → estado muda para `CONFIRMADO` (validação transacional com `FOR UPDATE`, **RN02**).
  3. `/instrutor/aulas` — Selecionar uma aula confirmada, preencher **Exercícios realizados** e **Pontos de melhoria**, e clicar em **Concluir aula** → gera relatório imediato para o candidato.
  4. `/instrutor/financeiro` — Mostrar receita bruta, taxa demonstrativa de 10%, valor líquido e histórico vindo diretamente do banco (US13).
  5. `/instrutor/veiculos` ou `/instrutor/disponibilidade` — Mostrar rapidamente gestão de frota e horários.
- **Ação:** Clicar em **Sair**.

### Etapa 4 — Pagamento Demonstrativo e Avaliação Pós-Conclusão (~1m)
- **Conta:** `candidato@autoconecta.test`
- **Ordem das telas:**
  1. `/candidato/pagamentos` — Mostrar aviso explícito de simulação acadêmica (**RN04**), escolher **Pix demonstrativo**, gerar cobrança e clicar em **Confirmar** no `MockPaymentProvider`.
  2. `/candidato/avaliacoes` — Avaliar a aula recém-concluída com 5 estrelas e comentário (**RN06**: só libera após aula concluída e recalcula a média do instrutor).
  3. `/candidato/mensagens` — Mostrar conversa privada vinculada à aula confirmada (US15).
- **Ação:** Clicar em **Sair**.

### Etapa 5 — Painel Administrativo, Validação e Auditoria (~1m)
- **Conta:** `admin@autoconecta.test`
- **Ordem das telas:**
  1. `/admin` — Mostrar indicadores consolidados, fila de validação, ocorrências e atividade recente.
  2. `/admin/validacao` — Abrir análise do instrutor pendente **Rafael Mendes**, mostrar link de download autenticado dos documentos privados, informar justificativa e demonstrar a decisão administrativa (explicando que trata-se de validação acadêmica da plataforma).
  3. `/admin/denuncias` — Mostrar tratamento de ocorrência (US16).
  4. `/admin/auditoria` — Mostrar trilha imutável somente leitura contendo todas as ações executadas ao vivo durante a apresentação!

---

## 3. Pontos de encerramento (Segurança e Limitações)

- **Segurança:** `bcryptjs`, cookies `HttpOnly`, proteção CSRF (`X-CSRF-Token` + `Origin`), RBAC validado na API (US17), SQL parametrizado, transações com `FOR UPDATE` e armazenamento privado de documentos.
- **Limitações transparentes da V1.0:** pagamentos simulados localmente (`MockPaymentProvider`), mapa demonstrativo sem chave externa, ausência de MFA/recuperação por e-mail/HTTPS de produção e foco em aulas avulsas (pacotes documentados para V2).
