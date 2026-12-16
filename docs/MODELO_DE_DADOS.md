# Modelo de Dados — AutoConecta V1.0

O banco de dados **`autoconecta`** utiliza **MySQL / MariaDB** com engine **InnoDB**, codificação **`utf8mb4_unicode_ci`**, valores monetários exclusivamente em **`DECIMAL(10,2)`** (nunca `FLOAT`) e integridade referencial rigorosa via **23 chaves estrangeiras**.

---

## 1. Diagrama Entidade-Relacionamento Implementado

```mermaid
erDiagram
  usuarios ||--o| candidatos : "1 para 0..1"
  usuarios ||--o| instrutores : "1 para 0..1"
  instrutores ||--o{ documentos_instrutor : "1 para N"
  instrutores ||--o{ veiculos : "1 para N"
  instrutores ||--o{ disponibilidades : "1 para N"
  candidatos ||--o{ agendamentos : "1 para N"
  instrutores ||--o{ agendamentos : "1 para N"
  veiculos |o--o{ agendamentos : "0..1 para N"
  agendamentos ||--o| pagamentos : "1 para 0..1 (MVP)"
  agendamentos ||--o| registros_aula : "1 para 0..1"
  agendamentos ||--o| avaliacoes : "1 para 0..1"
  agendamentos ||--o{ mensagens : "1 para N"
  agendamentos |o--o{ denuncias : "0..1 para N"
  agendamentos ||--o{ historico_agendamentos : "1 para N"
  usuarios ||--o{ auditoria : "1 para N (responsavel)"
```

---

## 2. Detalhamento das 14 Tabelas

### 2.1 `usuarios` (Entidade `Usuario`)
- **PK:** `id` (`INT UNSIGNED AUTO_INCREMENT`)
- **Campos:** `nome VARCHAR(120)`, `email VARCHAR(160) UNIQUE`, `senha_hash VARCHAR(255)`, `telefone VARCHAR(30)`, `municipio VARCHAR(100)`, `uf CHAR(2)`, `perfil ENUM('CANDIDATO','INSTRUTOR','ADMIN')`, `status_conta ENUM('ATIVO','INATIVO','SUSPENSO')`, `avatar_url VARCHAR(255) NULL`, `criado_em DATETIME`, `atualizado_em DATETIME`.
- **Índices:** `uq_usuarios_email`, `idx_usuarios_perfil`, `idx_usuarios_municipio_uf`.

### 2.2 `candidatos` (Entidade `Candidato`)
- **PK:** `id` (`INT UNSIGNED AUTO_INCREMENT`)
- **FK / Unique:** `usuario_id INT UNSIGNED UNIQUE` → `usuarios(id)` (`ON DELETE CASCADE`)
- **Campos:** `objetivo ENUM('PRIMEIRA_HABILITACAO','REFORCO_EXAME_PRATICO','APRIMORAMENTO_RETOMADA')`, `categoria ENUM('A','B','AB','C','D','E')`, `criado_em`, `atualizado_em`.

### 2.3 `instrutores` (Entidade `Instrutor`)
- **PK:** `id` (`INT UNSIGNED AUTO_INCREMENT`)
- **FKs:** `usuario_id UNIQUE` → `usuarios(id)` (`CASCADE`), `validado_por NULL` → `usuarios(id)` (`SET NULL`).
- **Campos:** `status_validacao ENUM('PENDENTE','APROVADO','CORRECAO_SOLICITADA','RECUSADO')`, `preco_hora DECIMAL(10,2)`, `nota_media DECIMAL(3,2)`, `total_avaliacoes INT UNSIGNED`, `regiao_atuacao VARCHAR(160)`, `bio TEXT`, `autorizacao_numero VARCHAR(80)`, `autorizacao_validade DATE`, `justificativa_validacao TEXT`, `validado_em DATETIME`, `aceita_solicitacoes TINYINT(1)`, `atende_sem_veiculo TINYINT(1)`, `latitude DECIMAL(10,7)`, `longitude DECIMAL(10,7)`, `criado_em`, `atualizado_em`.
- **Índices:** `uq_instrutores_usuario`, `idx_instrutores_validacao`, `idx_instrutores_preco`, `idx_instrutores_nota`.

### 2.4 `documentos_instrutor` (Entidade `DocumentoInstrutor`)
- **PK:** `id`
- **FK:** `instrutor_id` → `instrutores(id)` (`CASCADE`)
- **Campos:** `tipo ENUM('CREDENCIAL_INSTRUTOR','CNH_PROFISSIONAL','DOCUMENTO_VEICULO','COMPROVANTE_RESIDENCIA','OUTRO')`, `status ENUM('PENDENTE','APROVADO','CORRECAO_SOLICITADA','RECUSADO')`, `nome_original VARCHAR(255)`, `nome_armazenado VARCHAR(255)`, `caminho_privado VARCHAR(500)`, `mime_type VARCHAR(100)`, `tamanho_bytes INT UNSIGNED`, `observacao_admin TEXT`, `criado_em`, `atualizado_em`.

### 2.5 `veiculos` (Entidade `Veiculo`)
- **PK:** `id`
- **FK:** `instrutor_id` → `instrutores(id)` (`CASCADE`)
- **Campos:** `modelo VARCHAR(120)`, `ano SMALLINT UNSIGNED`, `placa VARCHAR(15) UNIQUE`, `cambio ENUM('MANUAL','AUTOMATICO')`, `documento_info VARCHAR(255)`, `ativo TINYINT(1)`, `criado_em`, `atualizado_em`.

### 2.6 `disponibilidades` (Entidade `Disponibilidade`)
- **PK:** `id`
- **FK:** `instrutor_id` → `instrutores(id)` (`CASCADE`)
- **Campos:** `dia_semana TINYINT UNSIGNED` (`0`=Dom .. `6`=Sáb), `hora_inicio TIME`, `hora_fim TIME`, `regiao_atendimento VARCHAR(160)`, `ativo TINYINT(1)`, `criado_em`, `atualizado_em`.

### 2.7 `agendamentos` (Entidade `Agendamento`)
- **PK:** `id`
- **FKs:** `candidato_id` → `candidatos(id)` (`RESTRICT`), `instrutor_id` → `instrutores(id)` (`RESTRICT`), `veiculo_id NULL` → `veiculos(id)` (`SET NULL`).
- **Campos:** `data_hora DATETIME`, `data_hora_fim DATETIME`, `duracao_minutos SMALLINT UNSIGNED`, `tipo_servico ENUM('AULA_AVULSA','REFORCO_EXAME','DIRECAO_URBANA','BALIZA_MANOBRAS','RODOVIA')`, `ponto_encontro VARCHAR(255)`, `preco_contratado DECIMAL(10,2)`, `status ENUM('SOLICITADO','CONFIRMADO','REAGENDAMENTO_PROPOSTO','RECUSADO','CONCLUIDO','CANCELADO')`, `status_anterior ENUM(...) NULL`, `data_hora_proposta DATETIME NULL`, `data_hora_fim_proposta DATETIME NULL`, `proposto_por ENUM('CANDIDATO','INSTRUTOR') NULL`, `motivo_alteracao TEXT NULL`, `criado_em`, `atualizado_em`.
- **Índices:** `idx_agend_candidato`, `idx_agend_instrutor_data` (usado para bloqueio de sobreposição RN02), `idx_agend_status`.

### 2.8 `pagamentos` (Entidade `Pagamento`)
- **PK:** `id`
- **FK / Unique:** `agendamento_id UNIQUE` → `agendamentos(id)` (`RESTRICT`)
- **Campos:** `valor_total DECIMAL(10,2)`, `taxa_plataforma DECIMAL(10,2)`, `valor_liquido DECIMAL(10,2)`, `percentual_taxa DECIMAL(5,2)`, `meio_pagamento ENUM('PIX_DEMO','CARTAO_DEMO','BOLETO_DEMO')`, `status ENUM('AGUARDANDO_CONFIRMACAO','CONFIRMADO','RECUSADO','CANCELADO','ESTORNADO')`, `provedor VARCHAR(60)`, `transacao_externa_id VARCHAR(100) UNIQUE`, `evento_idempotencia VARCHAR(120)`, `demonstrativo TINYINT(1)`, `confirmado_em DATETIME`, `criado_em`, `atualizado_em`.

### 2.9 `registros_aula` (Entidade `RegistroAula`)
- **PK:** `id`
- **FK / Unique:** `agendamento_id UNIQUE` → `agendamentos(id)` (`RESTRICT`)
- **Campos:** `hora_inicio_real DATETIME`, `hora_fim_real DATETIME NULL`, `exercicios TEXT`, `pontos_melhoria TEXT`, `observacoes TEXT`, `concluido_em DATETIME`, `criado_em`, `atualizado_em`.

### 2.10 `avaliacoes` (Entidade `Avaliacao`)
- **PK:** `id`
- **FKs:** `agendamento_id UNIQUE` → `agendamentos(id)` (`RESTRICT`), `candidato_id` → `candidatos(id)` (`RESTRICT`), `instrutor_id` → `instrutores(id)` (`RESTRICT`).
- **Campos:** `nota TINYINT UNSIGNED`, `comentario TEXT`, `criado_em DATETIME`.

### 2.11 `mensagens` (Entidade `Mensagem`)
- **PK:** `id`
- **FKs:** `agendamento_id` → `agendamentos(id)` (`CASCADE`), `remetente_id` → `usuarios(id)` (`RESTRICT`).
- **Campos:** `conteudo TEXT`, `data_envio DATETIME`.

### 2.12 `denuncias` (Entidade `Denuncia`)
- **PK:** `id`
- **FKs:** `agendamento_id NULL` → `agendamentos(id)` (`SET NULL`), `autor_id` → `usuarios(id)` (`RESTRICT`), `denunciado_id NULL` → `usuarios(id)` (`SET NULL`), `analisado_por NULL` → `usuarios(id)` (`SET NULL`).
- **Campos:** `motivo VARCHAR(200)`, `descricao TEXT`, `status ENUM('ABERTA','EM_ANALISE','RESOLVIDA','ARQUIVADA')`, `justificativa_admin TEXT`, `analisado_em DATETIME`, `criado_em`, `atualizado_em`.

### 2.13 `auditoria` (Entidade `Auditoria`)
- **PK:** `id` (`BIGINT UNSIGNED AUTO_INCREMENT`)
- **FK:** `responsavel_id NULL` → `usuarios(id)` (`SET NULL`)
- **Campos:** `entidade VARCHAR(60)`, `entidade_id VARCHAR(60)`, `acao VARCHAR(100)`, `detalhes TEXT`, `ip_origem VARCHAR(64)`, `data_hora DATETIME`.

### 2.14 `historico_agendamentos` (Tabela auxiliar)
- **PK:** `id` (`BIGINT UNSIGNED AUTO_INCREMENT`)
- **FKs:** `agendamento_id` → `agendamentos(id)` (`CASCADE`), `usuario_id NULL` → `usuarios(id)` (`SET NULL`).
- **Campos:** `status_anterior`, `status_novo`, `data_hora_anterior`, `data_hora_nova`, `observacao`, `criado_em`.

---

## 3. Adequações em relação ao Modelo Lógico Original (Figura 19, p. 26)

Para garantir funcionamento real sem alterar o documento acadêmico original, foram registradas as seguintes adequações justificadas:

1. **Vínculo de `DocumentoInstrutor`:** No diagrama original havia uma linha visual saindo de `DocumentoInstrutor` até `Agendamento`. Na implementação, `documentos_instrutor` pertence exclusivamente a `instrutores` (1:N), pois credenciais profissionais pertencem ao instrutor e não precisam ser reenviadas a cada aula.
2. **Cardinalidade `Agendamento` 1 : 0..1 `Pagamento` no MVP:** Como o candidato solicita a aula (`SOLICITADO`) e pode iniciar o pagamento demonstrativo posteriormente, a cardinalidade é `0..1` (com `UNIQUE(agendamento_id)`), mantendo suporte futuro a múltiplas tentativas por meio de tabela de transações se necessário.
3. **Inclusão do estado `RECUSADO` em `Agendamento`:** Complementa os estados da RN03 conforme previsto nos modelos hierárquicos de tarefas do documento acadêmico.
4. **Preservação do horário original durante reagendamento:** Adicionados `status_anterior`, `data_hora_proposta`, `data_hora_fim_proposta` e `proposto_por` em `agendamentos`, garantindo que recusar uma proposta sobre aula já confirmada preserve o agendamento confirmado original.
5. **Tabela auxiliar `historico_agendamentos`:** Criada para rastrear a linha do tempo de transições de cada agendamento.
6. **Campos técnicos de segurança e operação:** `senha_hash`, `status_conta`, `caminho_privado`, `transacao_externa_id`, `evento_idempotencia`, `pontos_melhoria`, `autor_id`, `denunciado_id`, `justificativa_validacao`, `justificativa_admin`, `autorizacao_numero`, `autorizacao_validade`, `latitude`/`longitude` demonstrativos e timestamps.
7. **Pacotes de aulas:** O fluxo de aulas avulsas está integralmente implementado; gestão de pacotes multi-aulas exigirá tabela futura (`pacotes_aulas`), registrada em [PENDENCIAS.md](PENDENCIAS.md).
