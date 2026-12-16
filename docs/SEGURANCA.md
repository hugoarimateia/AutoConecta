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
4. **Rate Limiting Distribuído:**
   - Rotas `POST /api/auth/login` e `POST /api/auth/register` protegidas pelo binding nativo `AUTH_RATE_LIMITER` da Cloudflare (`20 req/min` em dev/staging, `15 req/min` em produção), com fallback local apenas fora do Workers.
5. **Upload e Storage Privado de Documentos:**
   - Upload em memória com `busboy` (`5 MB` máx.), validação combinada de **extensão + MIME + magic bytes** (`%PDF`, PNG, JPEG, texto sem bytes nulos).
   - Armazenamento exclusivamente privado no bucket `instructor-documents` do Supabase Storage (chaves relativas; zero escrita em disco no Workers).
   - Download autenticado pelo backend enviando `Content-Disposition: attachment`, `X-Content-Type-Options: nosniff` e `Cache-Control: private, no-store`.
   - Limpeza de objetos órfãos caso a inserção no banco falhe após o upload.
6. **Cache Control:**
   - Respostas `/api/*` emitem `Cache-Control: private, no-store, no-cache, must-revalidate`.
   - `frontend/public/_headers` impede cache longo de `/index.html` e aplica cache imutável somente em `/assets/*` (com hash Vite).
7. **Banco de Dados e Supabase Data API:**
   - Consultas 100% parametrizadas via driver `pg` (`$1..$n`).
   - Todas as 14 tabelas e `storage.objects` possuem **Row Level Security (RLS)** habilitado com acesso revogado para `anon` e `authenticated`, impedindo exposição indevida pela Data API pública do Supabase mesmo que a chave `anon` seja descoberta.
   - Bloqueio rígido contra execução de `seed.ts` quando `NODE_ENV=production` ou `APP_ENV=production`.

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
