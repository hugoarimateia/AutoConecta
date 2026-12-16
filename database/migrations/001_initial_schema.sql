-- =============================================================================
-- AutoConecta (UEPB) — Schema Relacional V1.0
-- Compatível com MySQL 8+ e MariaDB 10.4+ (XAMPP)
-- Engine: InnoDB | Charset: utf8mb4 | Valores monetários em DECIMAL(10,2)
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `autoconecta`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `autoconecta`;

-- -----------------------------------------------------------------------------
-- 1. USUARIOS (Entidade Usuario)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nome` VARCHAR(120) NOT NULL,
  `email` VARCHAR(160) NOT NULL,
  `senha_hash` VARCHAR(255) NOT NULL,
  `telefone` VARCHAR(30) NOT NULL,
  `municipio` VARCHAR(100) NOT NULL,
  `uf` CHAR(2) NOT NULL,
  `perfil` ENUM('CANDIDATO', 'INSTRUTOR', 'ADMIN') NOT NULL,
  `status_conta` ENUM('ATIVO', 'INATIVO', 'SUSPENSO') NOT NULL DEFAULT 'ATIVO',
  `avatar_url` VARCHAR(255) NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_usuarios_email` (`email`),
  KEY `idx_usuarios_perfil` (`perfil`),
  KEY `idx_usuarios_municipio_uf` (`municipio`, `uf`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 2. CANDIDATOS (Entidade Candidato — Usuario 1 : 0..1 Candidato)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `candidatos` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `usuario_id` INT UNSIGNED NOT NULL,
  `objetivo` ENUM('PRIMEIRA_HABILITACAO', 'REFORCO_EXAME_PRATICO', 'APRIMORAMENTO_RETOMADA') NOT NULL DEFAULT 'PRIMEIRA_HABILITACAO',
  `categoria` ENUM('A', 'B', 'AB', 'C', 'D', 'E') NOT NULL DEFAULT 'B',
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_candidatos_usuario` (`usuario_id`),
  CONSTRAINT `fk_candidatos_usuario`
    FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 3. INSTRUTORES (Entidade Instrutor — Usuario 1 : 0..1 Instrutor)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `instrutores` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `usuario_id` INT UNSIGNED NOT NULL,
  `status_validacao` ENUM('PENDENTE', 'APROVADO', 'CORRECAO_SOLICITADA', 'RECUSADO') NOT NULL DEFAULT 'PENDENTE',
  `preco_hora` DECIMAL(10,2) NOT NULL DEFAULT 80.00,
  `nota_media` DECIMAL(3,2) NOT NULL DEFAULT 0.00,
  `total_avaliacoes` INT UNSIGNED NOT NULL DEFAULT 0,
  `regiao_atuacao` VARCHAR(160) NOT NULL DEFAULT '',
  `bio` TEXT NULL,
  `autorizacao_numero` VARCHAR(80) NULL,
  `autorizacao_validade` DATE NULL,
  `justificativa_validacao` TEXT NULL,
  `validado_por` INT UNSIGNED NULL,
  `validado_em` DATETIME NULL,
  `aceita_solicitacoes` TINYINT(1) NOT NULL DEFAULT 1,
  `atende_sem_veiculo` TINYINT(1) NOT NULL DEFAULT 0,
  `latitude` DECIMAL(10,7) NULL,
  `longitude` DECIMAL(10,7) NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_instrutores_usuario` (`usuario_id`),
  KEY `idx_instrutores_validacao` (`status_validacao`, `autorizacao_validade`),
  KEY `idx_instrutores_preco` (`preco_hora`),
  KEY `idx_instrutores_nota` (`nota_media`),
  CONSTRAINT `fk_instrutores_usuario`
    FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_instrutores_validado_por`
    FOREIGN KEY (`validado_por`) REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 4. DOCUMENTOS_INSTRUTOR (Entidade DocumentoInstrutor — Instrutor 1 : N)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `documentos_instrutor` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `instrutor_id` INT UNSIGNED NOT NULL,
  `tipo` ENUM('CREDENCIAL_INSTRUTOR', 'CNH_PROFISSIONAL', 'DOCUMENTO_VEICULO', 'COMPROVANTE_RESIDENCIA', 'OUTRO') NOT NULL,
  `status` ENUM('PENDENTE', 'APROVADO', 'CORRECAO_SOLICITADA', 'RECUSADO') NOT NULL DEFAULT 'PENDENTE',
  `nome_original` VARCHAR(255) NOT NULL,
  `nome_armazenado` VARCHAR(255) NOT NULL,
  `caminho_privado` VARCHAR(500) NOT NULL,
  `mime_type` VARCHAR(100) NOT NULL,
  `tamanho_bytes` INT UNSIGNED NOT NULL,
  `observacao_admin` TEXT NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_doc_instrutor` (`instrutor_id`, `status`),
  CONSTRAINT `fk_doc_instrutor`
    FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 5. VEICULOS (Entidade Veiculo — Instrutor 1 : N)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `veiculos` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `instrutor_id` INT UNSIGNED NOT NULL,
  `modelo` VARCHAR(120) NOT NULL,
  `ano` SMALLINT UNSIGNED NOT NULL,
  `placa` VARCHAR(15) NOT NULL,
  `cambio` ENUM('MANUAL', 'AUTOMATICO') NOT NULL DEFAULT 'MANUAL',
  `documento_info` VARCHAR(255) NULL,
  `ativo` TINYINT(1) NOT NULL DEFAULT 1,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_veiculos_placa` (`placa`),
  KEY `idx_veiculos_instrutor` (`instrutor_id`, `ativo`),
  KEY `idx_veiculos_cambio` (`cambio`),
  CONSTRAINT `fk_veiculos_instrutor`
    FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 6. DISPONIBILIDADES (Entidade Disponibilidade — Instrutor 1 : N)
-- dia_semana: 0=Domingo, 1=Segunda, 2=Terça, 3=Quarta, 4=Quinta, 5=Sexta, 6=Sábado
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `disponibilidades` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `instrutor_id` INT UNSIGNED NOT NULL,
  `dia_semana` TINYINT UNSIGNED NOT NULL,
  `hora_inicio` TIME NOT NULL,
  `hora_fim` TIME NOT NULL,
  `regiao_atendimento` VARCHAR(160) NULL,
  `ativo` TINYINT(1) NOT NULL DEFAULT 1,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_disp_instrutor_dia` (`instrutor_id`, `dia_semana`, `ativo`),
  CONSTRAINT `fk_disp_instrutor`
    FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 7. AGENDAMENTOS (Entidade Agendamento)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `agendamentos` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `candidato_id` INT UNSIGNED NOT NULL,
  `instrutor_id` INT UNSIGNED NOT NULL,
  `veiculo_id` INT UNSIGNED NULL,
  `data_hora` DATETIME NOT NULL,
  `data_hora_fim` DATETIME NOT NULL,
  `duracao_minutos` SMALLINT UNSIGNED NOT NULL DEFAULT 60,
  `tipo_servico` ENUM('AULA_AVULSA', 'REFORCO_EXAME', 'DIRECAO_URBANA', 'BALIZA_MANOBRAS', 'RODOVIA') NOT NULL DEFAULT 'AULA_AVULSA',
  `ponto_encontro` VARCHAR(255) NOT NULL,
  `preco_contratado` DECIMAL(10,2) NOT NULL,
  `status` ENUM('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO', 'RECUSADO', 'CONCLUIDO', 'CANCELADO') NOT NULL DEFAULT 'SOLICITADO',
  `status_anterior` ENUM('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO', 'RECUSADO', 'CONCLUIDO', 'CANCELADO') NULL,
  `data_hora_proposta` DATETIME NULL,
  `data_hora_fim_proposta` DATETIME NULL,
  `proposto_por` ENUM('CANDIDATO', 'INSTRUTOR') NULL,
  `motivo_alteracao` TEXT NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_agend_candidato` (`candidato_id`, `data_hora`),
  KEY `idx_agend_instrutor_data` (`instrutor_id`, `data_hora`, `data_hora_fim`, `status`),
  KEY `idx_agend_status` (`status`),
  CONSTRAINT `fk_agend_candidato`
    FOREIGN KEY (`candidato_id`) REFERENCES `candidatos` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_agend_instrutor`
    FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_agend_veiculo`
    FOREIGN KEY (`veiculo_id`) REFERENCES `veiculos` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 8. PAGAMENTOS (Entidade Pagamento — Agendamento 1 : 0..1 no MVP)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `pagamentos` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `agendamento_id` INT UNSIGNED NOT NULL,
  `valor_total` DECIMAL(10,2) NOT NULL,
  `taxa_plataforma` DECIMAL(10,2) NOT NULL,
  `valor_liquido` DECIMAL(10,2) NOT NULL,
  `percentual_taxa` DECIMAL(5,2) NOT NULL DEFAULT 10.00,
  `meio_pagamento` ENUM('PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO') NOT NULL,
  `status` ENUM('AGUARDANDO_CONFIRMACAO', 'CONFIRMADO', 'RECUSADO', 'CANCELADO', 'ESTORNADO') NOT NULL DEFAULT 'AGUARDANDO_CONFIRMACAO',
  `provedor` VARCHAR(60) NOT NULL DEFAULT 'MockPaymentProvider',
  `transacao_externa_id` VARCHAR(100) NOT NULL,
  `evento_idempotencia` VARCHAR(120) NULL,
  `demonstrativo` TINYINT(1) NOT NULL DEFAULT 1,
  `confirmado_em` DATETIME NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_pagamentos_agendamento` (`agendamento_id`),
  UNIQUE KEY `uq_pagamentos_transacao` (`transacao_externa_id`),
  KEY `idx_pag_status` (`status`),
  CONSTRAINT `fk_pag_agendamento`
    FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 9. REGISTROS_AULA (Entidade RegistroAula — Agendamento 1 : 0..1)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `registros_aula` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `agendamento_id` INT UNSIGNED NOT NULL,
  `hora_inicio_real` DATETIME NOT NULL,
  `hora_fim_real` DATETIME NULL,
  `exercicios` TEXT NULL,
  `pontos_melhoria` TEXT NULL,
  `observacoes` TEXT NULL,
  `concluido_em` DATETIME NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_registro_agendamento` (`agendamento_id`),
  CONSTRAINT `fk_registro_agendamento`
    FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 10. AVALIACOES (Entidade Avaliacao — Agendamento 1 : 0..1)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `avaliacoes` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `agendamento_id` INT UNSIGNED NOT NULL,
  `candidato_id` INT UNSIGNED NOT NULL,
  `instrutor_id` INT UNSIGNED NOT NULL,
  `nota` TINYINT UNSIGNED NOT NULL,
  `comentario` TEXT NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_avaliacao_agendamento` (`agendamento_id`),
  KEY `idx_aval_instrutor` (`instrutor_id`),
  CONSTRAINT `fk_aval_agendamento`
    FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_aval_candidato`
    FOREIGN KEY (`candidato_id`) REFERENCES `candidatos` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_aval_instrutor`
    FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 11. MENSAGENS (Entidade Mensagem — Agendamento 1 : N)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mensagens` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `agendamento_id` INT UNSIGNED NOT NULL,
  `remetente_id` INT UNSIGNED NOT NULL,
  `conteudo` TEXT NOT NULL,
  `data_envio` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_msg_agendamento_data` (`agendamento_id`, `data_envio`),
  CONSTRAINT `fk_msg_agendamento`
    FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_msg_remetente`
    FOREIGN KEY (`remetente_id`) REFERENCES `usuarios` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 12. DENUNCIAS (Entidade Denuncia — Agendamento 0..1 : N)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `denuncias` (
  `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `agendamento_id` INT UNSIGNED NULL,
  `autor_id` INT UNSIGNED NOT NULL,
  `denunciado_id` INT UNSIGNED NULL,
  `motivo` VARCHAR(200) NOT NULL,
  `descricao` TEXT NOT NULL,
  `status` ENUM('ABERTA', 'EM_ANALISE', 'RESOLVIDA', 'ARQUIVADA') NOT NULL DEFAULT 'ABERTA',
  `justificativa_admin` TEXT NULL,
  `analisado_por` INT UNSIGNED NULL,
  `analisado_em` DATETIME NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_denuncias_status` (`status`),
  KEY `idx_denuncias_autor` (`autor_id`),
  KEY `idx_denuncias_agendamento` (`agendamento_id`),
  CONSTRAINT `fk_denuncia_agendamento`
    FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_denuncia_autor`
    FOREIGN KEY (`autor_id`) REFERENCES `usuarios` (`id`)
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_denuncia_denunciado`
    FOREIGN KEY (`denunciado_id`) REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_denuncia_analisado_por`
    FOREIGN KEY (`analisado_por`) REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 13. AUDITORIA (Entidade Auditoria — Usuario 1 : N)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `auditoria` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `responsavel_id` INT UNSIGNED NULL,
  `entidade` VARCHAR(60) NOT NULL,
  `entidade_id` VARCHAR(60) NOT NULL,
  `acao` VARCHAR(100) NOT NULL,
  `detalhes` TEXT NULL,
  `ip_origem` VARCHAR(64) NULL,
  `data_hora` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_audit_data` (`data_hora`),
  KEY `idx_audit_entidade` (`entidade`, `entidade_id`),
  KEY `idx_audit_responsavel` (`responsavel_id`),
  CONSTRAINT `fk_audit_responsavel`
    FOREIGN KEY (`responsavel_id`) REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------------------------------
-- 14. HISTORICO_AGENDAMENTOS (Tabela auxiliar para rastreabilidade de mudanças)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `historico_agendamentos` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `agendamento_id` INT UNSIGNED NOT NULL,
  `usuario_id` INT UNSIGNED NULL,
  `status_anterior` VARCHAR(40) NULL,
  `status_novo` VARCHAR(40) NOT NULL,
  `data_hora_anterior` DATETIME NULL,
  `data_hora_nova` DATETIME NULL,
  `observacao` TEXT NULL,
  `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_hist_agend` (`agendamento_id`, `criado_em`),
  CONSTRAINT `fk_hist_agendamento`
    FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_hist_usuario`
    FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
