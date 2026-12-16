# Prova de Conceito (PoC) — Cloudflare Workers + Express + Static Assets

**Data da validação:** 15/12/2026  
**Ferramentas medidas:** `wrangler@4.173.1`, runtime local `workerd` (`compatibility_date: "2026-08-04"`, `compatibility_flags: ["nodejs_compat"]`), `backend/src/poc-worker.ts` + `scripts/poc-workers/wrangler.poc.jsonc`.

---

## 1. Resumo Executivo

A arquitetura **Worker único full-stack** (frontend `frontend/dist` via Workers Static Assets + backend Express 4 em `/api/*` usando `httpServerHandler` de `cloudflare:node`) **funcionou no runtime `workerd` local** após duas adaptações pontuais identificadas e comprovadas durante a PoC:

1. **Dependência transitiva `iconv-lite`:** O Express 4 / `raw-body` resolvia `iconv-lite@0.4.x`, causando `TypeError: require_streams(...) is not a function` no `workerd`. Resolvido com `"overrides": { "iconv-lite": "^0.6.3" }` em `backend/package.json`.
2. **Assinatura de `httpServerHandler` (`cloudflare:node`):** Passar `app` diretamente gerou `TypeError: server.address is not a function at resolvePort`. O padrão compatível no `workerd` atual é chamar `app.listen(8080)` e exportar `httpServerHandler({ port: 8080 })`.
3. **Achado crítico de CPU na autenticação (`bcryptjs` 10 rounds):** Embora `bcryptjs` execute corretamente no `workerd`, as medições reais mostraram **134 ms a 463 ms** por operação de hash/verificação. Como o plano **Cloudflare Workers Free** limita o tempo de CPU a **10 ms por invocação**, `bcryptjs` direto no Worker Free excede o limite de CPU. A estratégia **Alternativa A** (delegação exclusiva de hash/verificação para Supabase Edge Function autenticada `auth-hash`) ou **Alternativa B** (Supabase Auth) está documentada para aprovação do proprietário.

---

## 2. Evidências e Medições Reais no `workerd`

Execução realizada via `npx wrangler dev --config scripts/poc-workers/wrangler.poc.jsonc --port 8788 --ip 127.0.0.1`:

| Teste PoC | Endpoint | Resultado HTTP | Tempo / Payload Observado |
| :--- | :--- | :--- | :--- |
| Bundle dry-run | `wrangler deploy --dry-run` | Exit `0` | Total Upload: `2431.78 KiB` / gzip: `520.03 KiB` |
| Health check runtime | `GET /api/poc/health` | `200 OK` | `hasNodeCrypto: true`, `hasBuffer: true`, `hasPgClient: true` |
| JSON + Zod v4 (válido) | `POST /api/poc/json` | `200 OK` | `{"ok":true,"recebido":"AutoConecta"}` |
| JSON + Zod v4 (inválido) | `POST /api/poc/json` | `400 Bad Request` | Issues estruturadas do Zod v4 retornadas |
| Cookies HttpOnly + JWT + CSRF válido | `POST /api/poc/cookie-jwt` → `POST /api/poc/protected` | `200 OK` | `setCookies=2`, `timingSafeEqual` e `jwt.verify` válidos |
| CSRF inválido | `POST /api/poc/protected` | `403 Forbidden` | Bloqueio efetivo antes do handler protegido |
| `bcryptjs` 10 rounds (execução 1 - cold) | `POST /api/poc/bcrypt-bench` | `200 OK` | `hashDurationMs=463`, `verifyDurationMs=154`, wall `702.83 ms` |
| `bcryptjs` 10 rounds (execução 2) | `POST /api/poc/bcrypt-bench` | `200 OK` | `hashDurationMs=172`, `verifyDurationMs=134`, wall `394.45 ms` |
| `bcryptjs` 10 rounds (execução 3) | `POST /api/poc/bcrypt-bench` | `200 OK` | `hashDurationMs=137`, `verifyDurationMs=138`, wall `383.69 ms` |
| Upload multipart (`busboy`) + Download | `POST /api/poc/upload` → `GET /api/poc/download` | `201` / `200` | Arquivo em memória (`24 bytes`) e `Content-Disposition: attachment` |
| Rota `/api` inexistente | `GET /api/poc/does-not-exist` | `404 Not Found` | `application/json`, nunca `index.html` (`run_worker_first`) |
| Fallback SPA React Router | `GET /candidato/instrutores/1` | `200 OK` | `text/html; charset=utf-8` com `<div id="root">` |

---

## 3. Matriz de Compatibilidade

| Componente / Dependência | Classificação | Detalhes Técnicos e Adaptação Necessária |
| :--- | :--- | :--- |
| `express` (4.x) | **Compatível com adaptação** | Requer `nodejs_compat`, override `"iconv-lite": "^0.6.3"` e `app.listen(8080); export default httpServerHandler({ port: 8080 })`. |
| `cloudflare:node` (`httpServerHandler`) | **Compatível com adaptação** | Requer objeto `{ port }` ligado a `app.listen(port)`. |
| Workers Static Assets (`frontend/dist`) | **Compatível** | `not_found_handling: "single-page-application"` + `run_worker_first: ["/api", "/api/*"]` funcionaram conforme esperado. |
| `helmet` | **Compatível** | Headers de segurança aplicados sem erros no `workerd`. |
| `cors` | **Compatível** | Funciona; para produção/staging deve usar allowlist dinâmica via variável de ambiente. |
| `cookie-parser` | **Compatível** | Leitura e emissão de múltiplos cookies (`HttpOnly` + CSRF) validada. |
| `jsonwebtoken` | **Compatível** | Assinatura e verificação HMAC funcionam com `nodejs_compat`. |
| `zod` (`^4.6.7`) | **Compatível** | Schema parsing e `.issues` validados em `workerd`. |
| `Buffer` e `node:crypto` | **Compatível** | `crypto.randomBytes`, `crypto.timingSafeEqual` e `Buffer.from/concat` validados. |
| `busboy` (`^1.6.0`) | **Compatível** | Substitui `multer` (0.x/1.x vulnerável e acoplado a disco); parsing multipart em memória validado. |
| `pg` (`^8.23.1`) | **Compatível com adaptação** | `typeof Client === 'function'` validado no bundle/runtime `workerd`. Conexão TCP/Hyperdrive real **Não verificada** neste host (ausência de Docker/Postgres local e Hyperdrive remoto nesta etapa); exige `new Client({ connectionString: HYPERDRIVE.connectionString })` por requisição. |
| `bcryptjs` (10 rounds) | **Compatível com adaptação (Bloqueio Free CPU)** | Executa corretamente em `workerd`, porém consome **134–463 ms** de CPU por operação, superando o limite de **10 ms** do plano **Cloudflare Workers Free**. Exige **Alternativa A** (Edge Function `auth-hash`), Workers Paid ou **Alternativa B** (Supabase Auth). |
| `multer.diskStorage` / `fs` local | **Incompatível** | Sistema de arquivos local não é persistente nem compartilhado em Workers. Substituído por `busboy` em memória + **Supabase Storage** privado (`instructor-documents`). |
| `express-rate-limit` (memória) | **Compatível com adaptação** | Estado em memória não persiste entre isolates/POPs; exige binding nativo `ratelimits` do Cloudflare Workers. |
| Hyperdrive + Supabase Remoto | **Não verificado** | Depende de Account ID Cloudflare, criação de `autoconecta-staging-db` e projeto Supabase staging pelo proprietário. |

---

## 4. Diferenças Node Local vs. Cloudflare Workers

1. **Filesystem e Uploads:** Node local permite escrita em disco (`backend/storage`), enquanto Workers exige buffers em memória e persistência no Supabase Storage.
2. **Ciclo de vida do banco de dados:** Node local utiliza `pg.Pool` de longa duração; Workers exige `pg.Client` instanciado por requisição via `HYPERDRIVE.connectionString` e fechado em `res.on('finish' | 'close')`.
3. **Variáveis de Ambiente e Secrets:** Node lê `process.env` via `dotenv`; Workers injeta `env` (bindings `HYPERDRIVE`, `AUTH_RATE_LIMITER`, `ASSETS`, secrets) por invocação no `fetch(request, env, ctx)`, propagado via `AsyncLocalStorage` (`backend/src/config/runtime.ts`).
4. **Limite de CPU (`10 ms` no plano Free):** Operações síncronas de hash (`bcryptjs`) precisam rodar fora do Worker Free ou em plano/serviço apropriado.

---

## 5. Recomendação para Autenticação (Fase 05)

Antes de qualquer migração definitiva de autenticação, recomenda-se ao proprietário escolher entre:
- **Alternativa A (já preparada no código com fallback seguro):** Manter JWT/cookies HttpOnly/CSRF/RBAC na Cloudflare e configurar `AUTH_HASH_FUNCTION_URL` + `AUTH_HASH_INTERNAL_SECRET` apontando para a Edge Function `supabase/functions/auth-hash` (preserva 100% dos hashes existentes e IDs internos).
- **Alternativa B:** Migrar autenticação para **Supabase Auth**, mapeando `usuarios.auth_user_id` para `auth.users.id`.
- **Opção de Infraestrutura:** Contratar **Cloudflare Workers Paid** ($5/mês, 30s+ CPU por invocação), caso deseje manter `bcryptjs` diretamente no Worker sem Edge Function.
