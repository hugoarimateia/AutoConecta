# Segurança da Informação e Limites de Runtime — AutoConecta V2.0

---

## 1. Controles Implementados na Aplicação

1. **Autenticação e Sessão:**
   - Tokens JWT HMAC (`jsonwebtoken`) assinados no servidor com segredo `JWT_SECRET` injetado via secret de ambiente (nunca em código ou frontend).
   - Cookies `HttpOnly` e `SameSite=Lax`, com flag `Secure` ativada automaticamente em HTTPS, `staging` e `production`.
   - Nenhuma query ou endpoint expõe `senha_hash`.
   - Zero senhas demonstrativas no bundle público (`LoginPage.tsx` limpa) ou em arquivos versionados.
2. **Proteção CSRF e Origem:**
   - Double-submit cookie (`X-CSRF-Token` comparado via `crypto.timingSafeEqual`).
   - Validação dinâmica de cabeçalhos `Origin` e `Referer` contra allowlist (`CORS_ALLOWED_ORIGINS`, `FRONTEND_URL`) e mesma origem HTTPS da requisição.
3. **RBAC e Titularidade (RN05):**
   - Verificação obrigatória no servidor para `CANDIDATO`, `INSTRUTOR` e `ADMIN`, validando vínculo do registro em agendamentos, registros de aula, mensagens, documentos privados, pagamentos e denúncias.
4. **Rate Limiting Distribuído e Limitação Observada no Plano Free:**
   - Rotas `POST /api/auth/login` e `POST /api/auth/register` são verificadas diretamente na borda do Worker (`backend/src/worker.ts`) via binding `AUTH_RATE_LIMITER` da Cloudflare (`20 req/60s` em dev/staging, `15 req/60s` em produção) antes mesmo de acionar o Express, além do middleware em `ratelimit.middleware.ts` para Node local/CI.
   - **Achado empírico em homologação:** O binding `ratelimits` da Cloudflare usa contadores locais eventualmente consistentes por servidor de borda (PoP). Em rajada controlada de 50 requisições, todas retornaram `401` sem disparo imediato de `429` no teste automatizado (`SEC-RATELIMIT`). Antes da entrada em produção sob domínio customizado, recomenda-se configurar **Cloudflare WAF Rate Limiting Rule** como camada adicional na borda DNS.
5. **Upload e Storage Privado de Documentos:**
   - Upload em memória com `busboy` (`5 MB` máx.), validação combinada de **extensão + MIME + magic bytes** (`%PDF`, PNG, JPEG, texto sem bytes nulos).
   - Armazenamento exclusivamente privado no bucket `instructor-documents` do Supabase Storage (chaves relativas; zero escrita em disco no Workers). Testado em homologação com bloqueio a acesso público (`400 NoSuchBucket`) e bloqueio `403` para candidato tentando baixar documento de instrutor (`TA08.1`).
   - Download autenticado pelo backend enviando `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff` e `Cache-Control: private, no-store`.
   - Limpeza automática de objetos órfãos caso a inserção no banco falhe após o upload.
6. **Cache Control e Varredura de Bundle:**
   - Respostas `/api/*` emitem `Cache-Control: private, no-store, no-cache, must-revalidate`.
   - `frontend/public/_headers` impede cache longo de `/index.html` e aplica cache imutável somente em `/assets/*` (com hash Vite).
   - Varredura pós-build confirmou `0` ocorrências de `sb_secret_`, `service_role`, `JWT_SECRET`, `AUTH_HASH_INTERNAL_SECRET` ou senhas demonstrativas em `frontend/dist/assets/*.js`.
7. **Banco de Dados, TLS Hyperdrive e Supabase Data API:**
   - Consultas 100% parametrizadas via driver `pg` (`$1..$n`) com role dedicada `autoconecta_app` (`LOGIN`, sem `BYPASSRLS`, `DELETE` restrito e `auditoria` append-only).
   - Conexão Hyperdrive configurada com cache desabilitado (`--caching-disabled`) e `--sslmode require` (pois `verify-full` exige `--ca-certificate-id` pré-enviado via procedimento documentado em [`docs/DEPLOY.md`](./DEPLOY.md)).
   - Todas as 14 tabelas possuem **Row Level Security (RLS)** habilitado com acesso revogado para `anon` e `authenticated`, protegendo contra exposição pela Data API pública do Supabase.
   - **Telemetria real de CPU em homologação (`76` invocações via `wrangler tail`):** `0` erros `exceededCpu`; `/api/auth/login` consumiu `3–5 ms` de CPU usando a Edge Function `auth-hash`, mantendo margem confortável abaixo do teto de `10 ms` do plano Workers Free.

---

## 2. Achado Crítico de CPU no Workers Free e Opções de Autenticação (Fase 05)

Durante a prova de conceito real no `workerd` (`docs/POC_CLOUDFLARE_WORKERS.md`), `bcryptjs` com `10 rounds` executou com sucesso funcional, mas registrou:

- **1ª chamada (JIT frio):** `hash = 463 ms`, `verify = 154 ms`
- **Chamadas seguintes:** `hash = 137–172 ms`, `verify = 134–138 ms`

Como o plano **Cloudflare Workers Free** impõe limite de **10 ms de tempo de CPU por requisição**, manter `bcryptjs` diretamente no Worker em plano gratuito causará falha de CPU em `login`/`register` remotos (sem reduzir rounds nem enfraquecer segurança!).

### Opções Documentadas para Decisão do Proprietário

| Opção | Como Funciona | Impacto na Arquitetura |
| :--- | :--- | :--- |
| **Alternativa A (Ativa em staging `tuxqikpnzzpcnxkpupru`)** | Configurada via `AUTH_HASH_FUNCTION_URL` e `AUTH_HASH_INTERNAL_SECRET` apontando para a Edge Function `supabase/functions/auth-hash` (validação `X-Internal-Auth` com `timingSafeEqual`, `Content-Type: application/json` estrito, limite `1024` bytes e regex exclusiva para cost `10`, sem fallback local em Workers/staging/prod). Medição real remota em staging: hash `175 ms`, verify `187 ms`, 5x concorrência `477–488 ms`, bloqueios `401/415/413/400` validados. | Preserva 100% dos hashes `bcrypt` existentes, IDs internos, JWT `HttpOnly` e cookies na Cloudflare sem custo adicional. |
| **Alternativa B** | Migrar autenticação para **Supabase Auth**, mapeando `usuarios.auth_user_id` para `auth.users.id`. | Exige fluxo de redefinição/sincronização de usuários caso hashes não sejam importados diretamente e adaptação dos cookies/sessão. |
| **Plano Pago Cloudflare** | Utilizar **Cloudflare Workers Paid** ($5/mês, 30s+ CPU por invocação). | Mantém `bcryptjs` diretamente no Worker sem Edge Function adicional. |
