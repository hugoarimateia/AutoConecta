-- =============================================================================
-- AutoConecta (UEPB) — Storage privado, Role autoconecta_app e Políticas RLS
-- Sem senhas em SQL/Git e sem exigir superuser BYPASSRLS.
-- =============================================================================

-- 1. Criação idempotente do bucket privado `instructor-documents` no Supabase Storage
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.tables WHERE table_schema = 'storage' AND table_name = 'buckets') THEN
    INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    VALUES (
      'instructor-documents',
      'instructor-documents',
      false,
      5242880,
      ARRAY['application/pdf', 'image/png', 'image/jpeg', 'text/plain']
    )
    ON CONFLICT (id) DO UPDATE
      SET public = false,
          file_size_limit = 5242880,
          allowed_mime_types = ARRAY['application/pdf', 'image/png', 'image/jpeg', 'text/plain'];
  END IF;
END $$;

-- 2. Criação idempotente e privilégios mínimos para a role de aplicação `autoconecta_app`
DO $$
DECLARE
  op_tables TEXT[] := ARRAY[
    'usuarios',
    'candidatos',
    'instrutores',
    'documentos_instrutor',
    'veiculos',
    'disponibilidades',
    'agendamentos',
    'pagamentos',
    'registros_aula',
    'avaliacoes',
    'mensagens',
    'denuncias'
  ];
  del_tables TEXT[] := ARRAY[
    'veiculos',
    'disponibilidades',
    'documentos_instrutor'
  ];
  append_tables TEXT[] := ARRAY[
    'auditoria',
    'historico_agendamentos'
  ];
  tbl TEXT;
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'autoconecta_app') THEN
    CREATE ROLE autoconecta_app NOLOGIN NOINHERIT;
  END IF;

  -- Revoga privilégios amplos antes de aplicar permissões granulares
  REVOKE ALL ON SCHEMA public FROM autoconecta_app;
  REVOKE ALL ON ALL TABLES IN SCHEMA public FROM autoconecta_app;
  REVOKE ALL ON ALL SEQUENCES IN SCHEMA public FROM autoconecta_app;

  GRANT USAGE ON SCHEMA public TO autoconecta_app;
  GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO autoconecta_app;

  ALTER DEFAULT PRIVILEGES IN SCHEMA public
    REVOKE ALL ON TABLES FROM autoconecta_app;
  ALTER DEFAULT PRIVILEGES IN SCHEMA public
    GRANT USAGE, SELECT ON SEQUENCES TO autoconecta_app;

  -- Tabelas operacionais: SELECT, INSERT, UPDATE (sem DELETE amplo)
  FOREACH tbl IN ARRAY op_tables LOOP
    EXECUTE format('GRANT SELECT, INSERT, UPDATE ON TABLE public.%I TO autoconecta_app', tbl);

    EXECUTE format('DROP POLICY IF EXISTS app_select ON public.%I', tbl);
    EXECUTE format('CREATE POLICY app_select ON public.%I FOR SELECT TO autoconecta_app USING (true)', tbl);

    EXECUTE format('DROP POLICY IF EXISTS app_insert ON public.%I', tbl);
    EXECUTE format('CREATE POLICY app_insert ON public.%I FOR INSERT TO autoconecta_app WITH CHECK (true)', tbl);

    EXECUTE format('DROP POLICY IF EXISTS app_update ON public.%I', tbl);
    EXECUTE format('CREATE POLICY app_update ON public.%I FOR UPDATE TO autoconecta_app USING (true) WITH CHECK (true)', tbl);

    EXECUTE format('DROP POLICY IF EXISTS app_delete ON public.%I', tbl);
  END LOOP;

  -- DELETE restrito exclusivamente às entidades removíveis pelos fluxos de negócio
  FOREACH tbl IN ARRAY del_tables LOOP
    EXECUTE format('GRANT DELETE ON TABLE public.%I TO autoconecta_app', tbl);
    EXECUTE format('CREATE POLICY app_delete ON public.%I FOR DELETE TO autoconecta_app USING (true)', tbl);
  END LOOP;

  -- Tabelas append-only (auditoria e histórico): apenas SELECT e INSERT
  FOREACH tbl IN ARRAY append_tables LOOP
    EXECUTE format('REVOKE UPDATE, DELETE ON TABLE public.%I FROM autoconecta_app', tbl);
    EXECUTE format('GRANT SELECT, INSERT ON TABLE public.%I TO autoconecta_app', tbl);

    EXECUTE format('DROP POLICY IF EXISTS app_select ON public.%I', tbl);
    EXECUTE format('CREATE POLICY app_select ON public.%I FOR SELECT TO autoconecta_app USING (true)', tbl);

    EXECUTE format('DROP POLICY IF EXISTS app_insert ON public.%I', tbl);
    EXECUTE format('CREATE POLICY app_insert ON public.%I FOR INSERT TO autoconecta_app WITH CHECK (true)', tbl);

    EXECUTE format('DROP POLICY IF EXISTS app_update ON public.%I', tbl);
    EXECUTE format('DROP POLICY IF EXISTS app_delete ON public.%I', tbl);
  END LOOP;
END $$;

-- -----------------------------------------------------------------------------
-- Pós-migration obrigatório (executar diretamente via SQL Editor/CLI segura do Supabase,
-- nunca versionar a senha no Git nem em logs):
--
--   ALTER ROLE autoconecta_app WITH LOGIN PASSWORD '<SENHA_FORTE_EXCLUSIVA>';
--   GRANT CONNECT ON DATABASE postgres TO autoconecta_app;
-- -----------------------------------------------------------------------------
