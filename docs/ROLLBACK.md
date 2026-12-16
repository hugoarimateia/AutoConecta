# Procedimentos de Backup e Rollback

Este documento estabelece como recuperar o sistema em caso de falha após publicação em homologação ou produção.

---

## 1. Realidade dos Backups no Plano Supabase Free

- **Atenção:** O plano **Supabase Free não oferece backups automáticos diários recuperáveis nem Point-in-Time Recovery (PITR)**.
- Por esse motivo, **toda publicação em produção ou migration destrutiva exige backup lógico manual prévio fora do repositório**.

### Procedimento de Backup Manual Antes de Releases (`pg_dump`)

Execute fora do diretório do projeto (ex.: pasta protegida de backups):

```bash
# Substitua pelos dados de conexão administrativa apenas em sessão local segura
pg_dump --format=custom --no-owner --no-privileges \
  --file="../Backups_AutoConecta/autoconecta_prod_$(date +%Y%m%d_%H%M%S).dump" \
  "postgresql://postgres:<SENHA_ADMIN>@db.<PROJECT_REF>.supabase.co:5432/postgres?sslmode=require"
```

### Restauração Validada em Ambiente Isolado

```bash
pg_restore --clean --if-exists --no-owner --no-privileges \
  --dbname="postgresql://postgres:postgres@127.0.0.1:54322/postgres" \
  "../Backups_AutoConecta/autoconecta_prod_YYYYMMDD_HHMMSS.dump"
```

Para objetos do bucket privado `instructor-documents`, mantenha sincronização periódica autenticada via Supabase Storage API/CLI para armazenamento externo criptografado.

---

## 2. Rollback do Worker (Frontend + API) na Cloudflare

Como o frontend e a API estão acoplados no mesmo Worker por ambiente, o rollback do código e dos assets ocorre de forma atômica:

```bash
# Listar versões recentes publicadas
npx wrangler deployments list --env staging
npx wrangler deployments list --env production

# Reverter imediatamente para o version-id estável anterior
npx wrangler rollback <VERSION_ID> --env production
```

Após o rollback, valide imediatamente:
1. `GET /api/health` retornando `200`.
2. Acesso a `/` e `/candidato/buscar` retornando `200 text/html`.
3. Acesso a `/api/rota-inexistente` retornando `404 application/json`.

---

## 3. Incompatibilidade entre Código Anterior e Schema Novo

Reverter o código do Worker **não** reverte migrations já aplicadas no PostgreSQL.

| Cenário | Risco no Rollback | Regra Obrigatória |
| :--- | :--- | :--- |
| Adição de coluna opcional (`NULL`) ou índice novo | Baixo — código antigo continua operando | Seguro para rollback imediato do Worker |
| Renomear ou remover coluna / tabela / constraint usada pelo código antigo | **Crítico — código anterior quebra após rollback** | Utilizar padrão **Expand-Contract** em 2 releases |

### Padrão Expand-Contract

1. **Release 1 (Expand):** Adicionar nova coluna/tabela mantendo compatibilidade com a coluna antiga (triggers ou escrita dupla no backend).
2. **Release 2 (Contract):** Somente após validar estabilidade da Release 1 em produção sem necessidade de rollback, criar nova migration removendo a estrutura antiga.
3. Nunca apagar nem editar migrations já aplicadas em `develop` ou `main`. Em emergências graves de schema incompatível, restaurar o backup `.dump` verificado em banco de contingência ou aplicar migration corretiva `append-only`.
