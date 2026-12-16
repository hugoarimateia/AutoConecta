# Capítulo 1 — Banco de Dados (SQL Schema, Migrations e Seed)

> Parte integrante do Relatório de Código Linha a Linha do projeto acadêmico **AutoConecta V1.0 (UEPB)**.
> Retornar ao índice principal: [RELATORIO_CODIGO_LINHA_A_LINHA.md](../RELATORIO_CODIGO_LINHA_A_LINHA.md)

Total de arquivos neste capítulo: **3**

---
## Arquivo: `database/migrations/001_initial_schema.sql`

- **Caminho completo:** `database/migrations/001_initial_schema.sql`
- **Total de linhas:** 362
- **Finalidade:** Define a estrutura relacional completa do banco `autoconecta` (13 entidades do modelo lógico + tabela auxiliar de histórico), chaves primárias, estrangeiras, índices e tipos DECIMAL para valores financeiros.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Consumido por `backend/src/database/init.ts` e executado no MariaDB/MySQL do XAMPP.
- **Regras de negócio relacionadas:** RN01–RN07 (integridade referencial, unicidade de avaliação/pagamento por agendamento, valores em DECIMAL).
- **Exemplo prático de utilização:** Executado automaticamente via `npm run db:init` ou importado no phpMyAdmin.

### Código numerado

```sql
   1 | -- =============================================================================
   2 | -- AutoConecta (UEPB) — Schema Relacional V1.0
   3 | -- Compatível com MySQL 8+ e MariaDB 10.4+ (XAMPP)
   4 | -- Engine: InnoDB | Charset: utf8mb4 | Valores monetários em DECIMAL(10,2)
   5 | -- =============================================================================
   6 | 
   7 | CREATE DATABASE IF NOT EXISTS `autoconecta`
   8 |   CHARACTER SET utf8mb4
   9 |   COLLATE utf8mb4_unicode_ci;
  10 | 
  11 | USE `autoconecta`;
  12 | 
  13 | -- -----------------------------------------------------------------------------
  14 | -- 1. USUARIOS (Entidade Usuario)
  15 | -- -----------------------------------------------------------------------------
  16 | CREATE TABLE IF NOT EXISTS `usuarios` (
  17 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  18 |   `nome` VARCHAR(120) NOT NULL,
  19 |   `email` VARCHAR(160) NOT NULL,
  20 |   `senha_hash` VARCHAR(255) NOT NULL,
  21 |   `telefone` VARCHAR(30) NOT NULL,
  22 |   `municipio` VARCHAR(100) NOT NULL,
  23 |   `uf` CHAR(2) NOT NULL,
  24 |   `perfil` ENUM('CANDIDATO', 'INSTRUTOR', 'ADMIN') NOT NULL,
  25 |   `status_conta` ENUM('ATIVO', 'INATIVO', 'SUSPENSO') NOT NULL DEFAULT 'ATIVO',
  26 |   `avatar_url` VARCHAR(255) NULL,
  27 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  28 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  29 |   PRIMARY KEY (`id`),
  30 |   UNIQUE KEY `uq_usuarios_email` (`email`),
  31 |   KEY `idx_usuarios_perfil` (`perfil`),
  32 |   KEY `idx_usuarios_municipio_uf` (`municipio`, `uf`)
  33 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  34 | 
  35 | -- -----------------------------------------------------------------------------
  36 | -- 2. CANDIDATOS (Entidade Candidato — Usuario 1 : 0..1 Candidato)
  37 | -- -----------------------------------------------------------------------------
  38 | CREATE TABLE IF NOT EXISTS `candidatos` (
  39 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  40 |   `usuario_id` INT UNSIGNED NOT NULL,
  41 |   `objetivo` ENUM('PRIMEIRA_HABILITACAO', 'REFORCO_EXAME_PRATICO', 'APRIMORAMENTO_RETOMADA') NOT NULL DEFAULT 'PRIMEIRA_HABILITACAO',
  42 |   `categoria` ENUM('A', 'B', 'AB', 'C', 'D', 'E') NOT NULL DEFAULT 'B',
  43 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  44 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  45 |   PRIMARY KEY (`id`),
  46 |   UNIQUE KEY `uq_candidatos_usuario` (`usuario_id`),
  47 |   CONSTRAINT `fk_candidatos_usuario`
  48 |     FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
  49 |     ON DELETE CASCADE ON UPDATE CASCADE
  50 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  51 | 
  52 | -- -----------------------------------------------------------------------------
  53 | -- 3. INSTRUTORES (Entidade Instrutor — Usuario 1 : 0..1 Instrutor)
  54 | -- -----------------------------------------------------------------------------
  55 | CREATE TABLE IF NOT EXISTS `instrutores` (
  56 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  57 |   `usuario_id` INT UNSIGNED NOT NULL,
  58 |   `status_validacao` ENUM('PENDENTE', 'APROVADO', 'CORRECAO_SOLICITADA', 'RECUSADO') NOT NULL DEFAULT 'PENDENTE',
  59 |   `preco_hora` DECIMAL(10,2) NOT NULL DEFAULT 80.00,
  60 |   `nota_media` DECIMAL(3,2) NOT NULL DEFAULT 0.00,
  61 |   `total_avaliacoes` INT UNSIGNED NOT NULL DEFAULT 0,
  62 |   `regiao_atuacao` VARCHAR(160) NOT NULL DEFAULT '',
  63 |   `bio` TEXT NULL,
  64 |   `autorizacao_numero` VARCHAR(80) NULL,
  65 |   `autorizacao_validade` DATE NULL,
  66 |   `justificativa_validacao` TEXT NULL,
  67 |   `validado_por` INT UNSIGNED NULL,
  68 |   `validado_em` DATETIME NULL,
  69 |   `aceita_solicitacoes` TINYINT(1) NOT NULL DEFAULT 1,
  70 |   `atende_sem_veiculo` TINYINT(1) NOT NULL DEFAULT 0,
  71 |   `latitude` DECIMAL(10,7) NULL,
  72 |   `longitude` DECIMAL(10,7) NULL,
  73 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  74 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  75 |   PRIMARY KEY (`id`),
  76 |   UNIQUE KEY `uq_instrutores_usuario` (`usuario_id`),
  77 |   KEY `idx_instrutores_validacao` (`status_validacao`, `autorizacao_validade`),
  78 |   KEY `idx_instrutores_preco` (`preco_hora`),
  79 |   KEY `idx_instrutores_nota` (`nota_media`),
  80 |   CONSTRAINT `fk_instrutores_usuario`
  81 |     FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
  82 |     ON DELETE CASCADE ON UPDATE CASCADE,
  83 |   CONSTRAINT `fk_instrutores_validado_por`
  84 |     FOREIGN KEY (`validado_por`) REFERENCES `usuarios` (`id`)
  85 |     ON DELETE SET NULL ON UPDATE CASCADE
  86 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  87 | 
  88 | -- -----------------------------------------------------------------------------
  89 | -- 4. DOCUMENTOS_INSTRUTOR (Entidade DocumentoInstrutor — Instrutor 1 : N)
  90 | -- -----------------------------------------------------------------------------
  91 | CREATE TABLE IF NOT EXISTS `documentos_instrutor` (
  92 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  93 |   `instrutor_id` INT UNSIGNED NOT NULL,
  94 |   `tipo` ENUM('CREDENCIAL_INSTRUTOR', 'CNH_PROFISSIONAL', 'DOCUMENTO_VEICULO', 'COMPROVANTE_RESIDENCIA', 'OUTRO') NOT NULL,
  95 |   `status` ENUM('PENDENTE', 'APROVADO', 'CORRECAO_SOLICITADA', 'RECUSADO') NOT NULL DEFAULT 'PENDENTE',
  96 |   `nome_original` VARCHAR(255) NOT NULL,
  97 |   `nome_armazenado` VARCHAR(255) NOT NULL,
  98 |   `caminho_privado` VARCHAR(500) NOT NULL,
  99 |   `mime_type` VARCHAR(100) NOT NULL,
 100 |   `tamanho_bytes` INT UNSIGNED NOT NULL,
 101 |   `observacao_admin` TEXT NULL,
 102 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 103 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 104 |   PRIMARY KEY (`id`),
 105 |   KEY `idx_doc_instrutor` (`instrutor_id`, `status`),
 106 |   CONSTRAINT `fk_doc_instrutor`
 107 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 108 |     ON DELETE CASCADE ON UPDATE CASCADE
 109 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 110 | 
 111 | -- -----------------------------------------------------------------------------
 112 | -- 5. VEICULOS (Entidade Veiculo — Instrutor 1 : N)
 113 | -- -----------------------------------------------------------------------------
 114 | CREATE TABLE IF NOT EXISTS `veiculos` (
 115 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 116 |   `instrutor_id` INT UNSIGNED NOT NULL,
 117 |   `modelo` VARCHAR(120) NOT NULL,
 118 |   `ano` SMALLINT UNSIGNED NOT NULL,
 119 |   `placa` VARCHAR(15) NOT NULL,
 120 |   `cambio` ENUM('MANUAL', 'AUTOMATICO') NOT NULL DEFAULT 'MANUAL',
 121 |   `documento_info` VARCHAR(255) NULL,
 122 |   `ativo` TINYINT(1) NOT NULL DEFAULT 1,
 123 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 124 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 125 |   PRIMARY KEY (`id`),
 126 |   UNIQUE KEY `uq_veiculos_placa` (`placa`),
 127 |   KEY `idx_veiculos_instrutor` (`instrutor_id`, `ativo`),
 128 |   KEY `idx_veiculos_cambio` (`cambio`),
 129 |   CONSTRAINT `fk_veiculos_instrutor`
 130 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 131 |     ON DELETE CASCADE ON UPDATE CASCADE
 132 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 133 | 
 134 | -- -----------------------------------------------------------------------------
 135 | -- 6. DISPONIBILIDADES (Entidade Disponibilidade — Instrutor 1 : N)
 136 | -- dia_semana: 0=Domingo, 1=Segunda, 2=Terça, 3=Quarta, 4=Quinta, 5=Sexta, 6=Sábado
 137 | -- -----------------------------------------------------------------------------
 138 | CREATE TABLE IF NOT EXISTS `disponibilidades` (
 139 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 140 |   `instrutor_id` INT UNSIGNED NOT NULL,
 141 |   `dia_semana` TINYINT UNSIGNED NOT NULL,
 142 |   `hora_inicio` TIME NOT NULL,
 143 |   `hora_fim` TIME NOT NULL,
 144 |   `regiao_atendimento` VARCHAR(160) NULL,
 145 |   `ativo` TINYINT(1) NOT NULL DEFAULT 1,
 146 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 147 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 148 |   PRIMARY KEY (`id`),
 149 |   KEY `idx_disp_instrutor_dia` (`instrutor_id`, `dia_semana`, `ativo`),
 150 |   CONSTRAINT `fk_disp_instrutor`
 151 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 152 |     ON DELETE CASCADE ON UPDATE CASCADE
 153 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 154 | 
 155 | -- -----------------------------------------------------------------------------
 156 | -- 7. AGENDAMENTOS (Entidade Agendamento)
 157 | -- -----------------------------------------------------------------------------
 158 | CREATE TABLE IF NOT EXISTS `agendamentos` (
 159 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 160 |   `candidato_id` INT UNSIGNED NOT NULL,
 161 |   `instrutor_id` INT UNSIGNED NOT NULL,
 162 |   `veiculo_id` INT UNSIGNED NULL,
 163 |   `data_hora` DATETIME NOT NULL,
 164 |   `data_hora_fim` DATETIME NOT NULL,
 165 |   `duracao_minutos` SMALLINT UNSIGNED NOT NULL DEFAULT 60,
 166 |   `tipo_servico` ENUM('AULA_AVULSA', 'REFORCO_EXAME', 'DIRECAO_URBANA', 'BALIZA_MANOBRAS', 'RODOVIA') NOT NULL DEFAULT 'AULA_AVULSA',
 167 |   `ponto_encontro` VARCHAR(255) NOT NULL,
 168 |   `preco_contratado` DECIMAL(10,2) NOT NULL,
 169 |   `status` ENUM('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO', 'RECUSADO', 'CONCLUIDO', 'CANCELADO') NOT NULL DEFAULT 'SOLICITADO',
 170 |   `status_anterior` ENUM('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO', 'RECUSADO', 'CONCLUIDO', 'CANCELADO') NULL,
 171 |   `data_hora_proposta` DATETIME NULL,
 172 |   `data_hora_fim_proposta` DATETIME NULL,
 173 |   `proposto_por` ENUM('CANDIDATO', 'INSTRUTOR') NULL,
 174 |   `motivo_alteracao` TEXT NULL,
 175 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 176 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 177 |   PRIMARY KEY (`id`),
 178 |   KEY `idx_agend_candidato` (`candidato_id`, `data_hora`),
 179 |   KEY `idx_agend_instrutor_data` (`instrutor_id`, `data_hora`, `data_hora_fim`, `status`),
 180 |   KEY `idx_agend_status` (`status`),
 181 |   CONSTRAINT `fk_agend_candidato`
 182 |     FOREIGN KEY (`candidato_id`) REFERENCES `candidatos` (`id`)
 183 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 184 |   CONSTRAINT `fk_agend_instrutor`
 185 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 186 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 187 |   CONSTRAINT `fk_agend_veiculo`
 188 |     FOREIGN KEY (`veiculo_id`) REFERENCES `veiculos` (`id`)
 189 |     ON DELETE SET NULL ON UPDATE CASCADE
 190 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 191 | 
 192 | -- -----------------------------------------------------------------------------
 193 | -- 8. PAGAMENTOS (Entidade Pagamento — Agendamento 1 : 0..1 no MVP)
 194 | -- -----------------------------------------------------------------------------
 195 | CREATE TABLE IF NOT EXISTS `pagamentos` (
 196 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 197 |   `agendamento_id` INT UNSIGNED NOT NULL,
 198 |   `valor_total` DECIMAL(10,2) NOT NULL,
 199 |   `taxa_plataforma` DECIMAL(10,2) NOT NULL,
 200 |   `valor_liquido` DECIMAL(10,2) NOT NULL,
 201 |   `percentual_taxa` DECIMAL(5,2) NOT NULL DEFAULT 10.00,
 202 |   `meio_pagamento` ENUM('PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO') NOT NULL,
 203 |   `status` ENUM('AGUARDANDO_CONFIRMACAO', 'CONFIRMADO', 'RECUSADO', 'CANCELADO', 'ESTORNADO') NOT NULL DEFAULT 'AGUARDANDO_CONFIRMACAO',
 204 |   `provedor` VARCHAR(60) NOT NULL DEFAULT 'MockPaymentProvider',
 205 |   `transacao_externa_id` VARCHAR(100) NOT NULL,
 206 |   `evento_idempotencia` VARCHAR(120) NULL,
 207 |   `demonstrativo` TINYINT(1) NOT NULL DEFAULT 1,
 208 |   `confirmado_em` DATETIME NULL,
 209 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 210 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 211 |   PRIMARY KEY (`id`),
 212 |   UNIQUE KEY `uq_pagamentos_agendamento` (`agendamento_id`),
 213 |   UNIQUE KEY `uq_pagamentos_transacao` (`transacao_externa_id`),
 214 |   KEY `idx_pag_status` (`status`),
 215 |   CONSTRAINT `fk_pag_agendamento`
 216 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 217 |     ON DELETE RESTRICT ON UPDATE CASCADE
 218 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 219 | 
 220 | -- -----------------------------------------------------------------------------
 221 | -- 9. REGISTROS_AULA (Entidade RegistroAula — Agendamento 1 : 0..1)
 222 | -- -----------------------------------------------------------------------------
 223 | CREATE TABLE IF NOT EXISTS `registros_aula` (
 224 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 225 |   `agendamento_id` INT UNSIGNED NOT NULL,
 226 |   `hora_inicio_real` DATETIME NOT NULL,
 227 |   `hora_fim_real` DATETIME NULL,
 228 |   `exercicios` TEXT NULL,
 229 |   `pontos_melhoria` TEXT NULL,
 230 |   `observacoes` TEXT NULL,
 231 |   `concluido_em` DATETIME NULL,
 232 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 233 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 234 |   PRIMARY KEY (`id`),
 235 |   UNIQUE KEY `uq_registro_agendamento` (`agendamento_id`),
 236 |   CONSTRAINT `fk_registro_agendamento`
 237 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 238 |     ON DELETE RESTRICT ON UPDATE CASCADE
 239 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 240 | 
 241 | -- -----------------------------------------------------------------------------
 242 | -- 10. AVALIACOES (Entidade Avaliacao — Agendamento 1 : 0..1)
 243 | -- -----------------------------------------------------------------------------
 244 | CREATE TABLE IF NOT EXISTS `avaliacoes` (
 245 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 246 |   `agendamento_id` INT UNSIGNED NOT NULL,
 247 |   `candidato_id` INT UNSIGNED NOT NULL,
 248 |   `instrutor_id` INT UNSIGNED NOT NULL,
 249 |   `nota` TINYINT UNSIGNED NOT NULL,
 250 |   `comentario` TEXT NULL,
 251 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 252 |   PRIMARY KEY (`id`),
 253 |   UNIQUE KEY `uq_avaliacao_agendamento` (`agendamento_id`),
 254 |   KEY `idx_aval_instrutor` (`instrutor_id`),
 255 |   CONSTRAINT `fk_aval_agendamento`
 256 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 257 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 258 |   CONSTRAINT `fk_aval_candidato`
 259 |     FOREIGN KEY (`candidato_id`) REFERENCES `candidatos` (`id`)
 260 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 261 |   CONSTRAINT `fk_aval_instrutor`
 262 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 263 |     ON DELETE RESTRICT ON UPDATE CASCADE
 264 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 265 | 
 266 | -- -----------------------------------------------------------------------------
 267 | -- 11. MENSAGENS (Entidade Mensagem — Agendamento 1 : N)
 268 | -- -----------------------------------------------------------------------------
 269 | CREATE TABLE IF NOT EXISTS `mensagens` (
 270 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 271 |   `agendamento_id` INT UNSIGNED NOT NULL,
 272 |   `remetente_id` INT UNSIGNED NOT NULL,
 273 |   `conteudo` TEXT NOT NULL,
 274 |   `data_envio` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 275 |   PRIMARY KEY (`id`),
 276 |   KEY `idx_msg_agendamento_data` (`agendamento_id`, `data_envio`),
 277 |   CONSTRAINT `fk_msg_agendamento`
 278 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 279 |     ON DELETE CASCADE ON UPDATE CASCADE,
 280 |   CONSTRAINT `fk_msg_remetente`
 281 |     FOREIGN KEY (`remetente_id`) REFERENCES `usuarios` (`id`)
 282 |     ON DELETE RESTRICT ON UPDATE CASCADE
 283 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 284 | 
 285 | -- -----------------------------------------------------------------------------
 286 | -- 12. DENUNCIAS (Entidade Denuncia — Agendamento 0..1 : N)
 287 | -- -----------------------------------------------------------------------------
 288 | CREATE TABLE IF NOT EXISTS `denuncias` (
 289 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 290 |   `agendamento_id` INT UNSIGNED NULL,
 291 |   `autor_id` INT UNSIGNED NOT NULL,
 292 |   `denunciado_id` INT UNSIGNED NULL,
 293 |   `motivo` VARCHAR(200) NOT NULL,
 294 |   `descricao` TEXT NOT NULL,
 295 |   `status` ENUM('ABERTA', 'EM_ANALISE', 'RESOLVIDA', 'ARQUIVADA') NOT NULL DEFAULT 'ABERTA',
 296 |   `justificativa_admin` TEXT NULL,
 297 |   `analisado_por` INT UNSIGNED NULL,
 298 |   `analisado_em` DATETIME NULL,
 299 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 300 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 301 |   PRIMARY KEY (`id`),
 302 |   KEY `idx_denuncias_status` (`status`),
 303 |   KEY `idx_denuncias_autor` (`autor_id`),
 304 |   KEY `idx_denuncias_agendamento` (`agendamento_id`),
 305 |   CONSTRAINT `fk_denuncia_agendamento`
 306 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 307 |     ON DELETE SET NULL ON UPDATE CASCADE,
 308 |   CONSTRAINT `fk_denuncia_autor`
 309 |     FOREIGN KEY (`autor_id`) REFERENCES `usuarios` (`id`)
 310 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 311 |   CONSTRAINT `fk_denuncia_denunciado`
 312 |     FOREIGN KEY (`denunciado_id`) REFERENCES `usuarios` (`id`)
 313 |     ON DELETE SET NULL ON UPDATE CASCADE,
 314 |   CONSTRAINT `fk_denuncia_analisado_por`
 315 |     FOREIGN KEY (`analisado_por`) REFERENCES `usuarios` (`id`)
 316 |     ON DELETE SET NULL ON UPDATE CASCADE
 317 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 318 | 
 319 | -- -----------------------------------------------------------------------------
 320 | -- 13. AUDITORIA (Entidade Auditoria — Usuario 1 : N)
 321 | -- -----------------------------------------------------------------------------
 322 | CREATE TABLE IF NOT EXISTS `auditoria` (
 323 |   `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
 324 |   `responsavel_id` INT UNSIGNED NULL,
 325 |   `entidade` VARCHAR(60) NOT NULL,
 326 |   `entidade_id` VARCHAR(60) NOT NULL,
 327 |   `acao` VARCHAR(100) NOT NULL,
 328 |   `detalhes` TEXT NULL,
 329 |   `ip_origem` VARCHAR(64) NULL,
 330 |   `data_hora` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 331 |   PRIMARY KEY (`id`),
 332 |   KEY `idx_audit_data` (`data_hora`),
 333 |   KEY `idx_audit_entidade` (`entidade`, `entidade_id`),
 334 |   KEY `idx_audit_responsavel` (`responsavel_id`),
 335 |   CONSTRAINT `fk_audit_responsavel`
 336 |     FOREIGN KEY (`responsavel_id`) REFERENCES `usuarios` (`id`)
 337 |     ON DELETE SET NULL ON UPDATE CASCADE
 338 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 339 | 
 340 | -- -----------------------------------------------------------------------------
 341 | -- 14. HISTORICO_AGENDAMENTOS (Tabela auxiliar para rastreabilidade de mudanças)
 342 | -- -----------------------------------------------------------------------------
 343 | CREATE TABLE IF NOT EXISTS `historico_agendamentos` (
 344 |   `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
 345 |   `agendamento_id` INT UNSIGNED NOT NULL,
 346 |   `usuario_id` INT UNSIGNED NULL,
 347 |   `status_anterior` VARCHAR(40) NULL,
 348 |   `status_novo` VARCHAR(40) NOT NULL,
 349 |   `data_hora_anterior` DATETIME NULL,
 350 |   `data_hora_nova` DATETIME NULL,
 351 |   `observacao` TEXT NULL,
 352 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 353 |   PRIMARY KEY (`id`),
 354 |   KEY `idx_hist_agend` (`agendamento_id`, `criado_em`),
 355 |   CONSTRAINT `fk_hist_agendamento`
 356 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 357 |     ON DELETE CASCADE ON UPDATE CASCADE,
 358 |   CONSTRAINT `fk_hist_usuario`
 359 |     FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
 360 |     ON DELETE SET NULL ON UPDATE CASCADE
 361 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 362 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário SQL organizando a seção: `=============================================================================`.
- **Linha 2:** Comentário SQL organizando a seção: `AutoConecta (UEPB) — Schema Relacional V1.0`.
- **Linha 3:** Comentário SQL organizando a seção: `Compatível com MySQL 8+ e MariaDB 10.4+ (XAMPP)`.
- **Linha 4:** Comentário SQL organizando a seção: `Engine: InnoDB | Charset: utf8mb4 | Valores monetários em DECIMAL(10,2)`.
- **Linha 5:** Comentário SQL organizando a seção: `=============================================================================`.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Cria o banco de dados `autoconecta` caso ainda não exista, preservando execução idempotente.
- **Linha 8:** Define coluna, cláusula ou instrução SQL: `CHARACTER SET utf8mb4`.
- **Linha 9:** Define coluna, cláusula ou instrução SQL: `COLLATE utf8mb4_unicode_ci;`.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Seleciona o banco `autoconecta` como contexto ativo para criação das tabelas.
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 14:** Comentário SQL organizando a seção: `1. USUARIOS (Entidade Usuario)`.
- **Linha 15:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 16:** Cria a tabela relacional definida nesta instrução (`usuarios`) caso ainda não exista.
- **Linha 17:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 18:** Define coluna, cláusula ou instrução SQL: ``nome` VARCHAR(120) NOT NULL,`.
- **Linha 19:** Define coluna, cláusula ou instrução SQL: ``email` VARCHAR(160) NOT NULL,`.
- **Linha 20:** Define coluna, cláusula ou instrução SQL: ``senha_hash` VARCHAR(255) NOT NULL,`.
- **Linha 21:** Define coluna, cláusula ou instrução SQL: ``telefone` VARCHAR(30) NOT NULL,`.
- **Linha 22:** Define coluna, cláusula ou instrução SQL: ``municipio` VARCHAR(100) NOT NULL,`.
- **Linha 23:** Define coluna, cláusula ou instrução SQL: ``uf` CHAR(2) NOT NULL,`.
- **Linha 24:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 25:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 26:** Define coluna, cláusula ou instrução SQL: ``avatar_url` VARCHAR(255) NULL,`.
- **Linha 27:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 28:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 29:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 30:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 31:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 32:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 33:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 36:** Comentário SQL organizando a seção: `2. CANDIDATOS (Entidade Candidato — Usuario 1 : 0..1 Candidato)`.
- **Linha 37:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 38:** Cria a tabela relacional definida nesta instrução (`candidatos`) caso ainda não exista.
- **Linha 39:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 40:** Define coluna, cláusula ou instrução SQL: ``usuario_id` INT UNSIGNED NOT NULL,`.
- **Linha 41:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 42:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 43:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 44:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 45:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 46:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 47:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 48:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 49:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 50:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 51:** Linha em branco para separação visual entre blocos.
- **Linha 52:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 53:** Comentário SQL organizando a seção: `3. INSTRUTORES (Entidade Instrutor — Usuario 1 : 0..1 Instrutor)`.
- **Linha 54:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 55:** Cria a tabela relacional definida nesta instrução (`instrutores`) caso ainda não exista.
- **Linha 56:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 57:** Define coluna, cláusula ou instrução SQL: ``usuario_id` INT UNSIGNED NOT NULL,`.
- **Linha 58:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 59:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 60:** Define coluna, cláusula ou instrução SQL: ``nota_media` DECIMAL(3,2) NOT NULL DEFAULT 0.00,`.
- **Linha 61:** Define coluna, cláusula ou instrução SQL: ``total_avaliacoes` INT UNSIGNED NOT NULL DEFAULT 0,`.
- **Linha 62:** Define coluna, cláusula ou instrução SQL: ``regiao_atuacao` VARCHAR(160) NOT NULL DEFAULT '',`.
- **Linha 63:** Define coluna, cláusula ou instrução SQL: ``bio` TEXT NULL,`.
- **Linha 64:** Define coluna, cláusula ou instrução SQL: ``autorizacao_numero` VARCHAR(80) NULL,`.
- **Linha 65:** Define coluna, cláusula ou instrução SQL: ``autorizacao_validade` DATE NULL,`.
- **Linha 66:** Define coluna, cláusula ou instrução SQL: ``justificativa_validacao` TEXT NULL,`.
- **Linha 67:** Define coluna, cláusula ou instrução SQL: ``validado_por` INT UNSIGNED NULL,`.
- **Linha 68:** Define coluna, cláusula ou instrução SQL: ``validado_em` DATETIME NULL,`.
- **Linha 69:** Define coluna, cláusula ou instrução SQL: ``aceita_solicitacoes` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 70:** Define coluna, cláusula ou instrução SQL: ``atende_sem_veiculo` TINYINT(1) NOT NULL DEFAULT 0,`.
- **Linha 71:** Define coluna, cláusula ou instrução SQL: ``latitude` DECIMAL(10,7) NULL,`.
- **Linha 72:** Define coluna, cláusula ou instrução SQL: ``longitude` DECIMAL(10,7) NULL,`.
- **Linha 73:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 74:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 75:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 76:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 77:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 78:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 79:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 80:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 81:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 82:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 83:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 84:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 85:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 86:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 87:** Linha em branco para separação visual entre blocos.
- **Linha 88:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 89:** Comentário SQL organizando a seção: `4. DOCUMENTOS_INSTRUTOR (Entidade DocumentoInstrutor — Instrutor 1 : N)`.
- **Linha 90:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 91:** Cria a tabela relacional definida nesta instrução (`documentos_instrutor`) caso ainda não exista.
- **Linha 92:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 93:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 94:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 95:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 96:** Define coluna, cláusula ou instrução SQL: ``nome_original` VARCHAR(255) NOT NULL,`.
- **Linha 97:** Define coluna, cláusula ou instrução SQL: ``nome_armazenado` VARCHAR(255) NOT NULL,`.
- **Linha 98:** Define coluna, cláusula ou instrução SQL: ``caminho_privado` VARCHAR(500) NOT NULL,`.
- **Linha 99:** Define coluna, cláusula ou instrução SQL: ``mime_type` VARCHAR(100) NOT NULL,`.
- **Linha 100:** Define coluna, cláusula ou instrução SQL: ``tamanho_bytes` INT UNSIGNED NOT NULL,`.
- **Linha 101:** Define coluna, cláusula ou instrução SQL: ``observacao_admin` TEXT NULL,`.
- **Linha 102:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 103:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 104:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 105:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 106:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 107:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 108:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 109:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 110:** Linha em branco para separação visual entre blocos.
- **Linha 111:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 112:** Comentário SQL organizando a seção: `5. VEICULOS (Entidade Veiculo — Instrutor 1 : N)`.
- **Linha 113:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 114:** Cria a tabela relacional definida nesta instrução (`veiculos`) caso ainda não exista.
- **Linha 115:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 116:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 117:** Define coluna, cláusula ou instrução SQL: ``modelo` VARCHAR(120) NOT NULL,`.
- **Linha 118:** Define coluna, cláusula ou instrução SQL: ``ano` SMALLINT UNSIGNED NOT NULL,`.
- **Linha 119:** Define coluna, cláusula ou instrução SQL: ``placa` VARCHAR(15) NOT NULL,`.
- **Linha 120:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 121:** Define coluna, cláusula ou instrução SQL: ``documento_info` VARCHAR(255) NULL,`.
- **Linha 122:** Define coluna, cláusula ou instrução SQL: ``ativo` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 123:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 124:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 125:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 126:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 127:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 128:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 129:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 130:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 131:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 132:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 133:** Linha em branco para separação visual entre blocos.
- **Linha 134:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 135:** Comentário SQL organizando a seção: `6. DISPONIBILIDADES (Entidade Disponibilidade — Instrutor 1 : N)`.
- **Linha 136:** Comentário SQL organizando a seção: `dia_semana: 0=Domingo, 1=Segunda, 2=Terça, 3=Quarta, 4=Quinta, 5=Sexta, 6=Sábado`.
- **Linha 137:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 138:** Cria a tabela relacional definida nesta instrução (`disponibilidades`) caso ainda não exista.
- **Linha 139:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 140:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 141:** Define coluna, cláusula ou instrução SQL: ``dia_semana` TINYINT UNSIGNED NOT NULL,`.
- **Linha 142:** Define coluna, cláusula ou instrução SQL: ``hora_inicio` TIME NOT NULL,`.
- **Linha 143:** Define coluna, cláusula ou instrução SQL: ``hora_fim` TIME NOT NULL,`.
- **Linha 144:** Define coluna, cláusula ou instrução SQL: ``regiao_atendimento` VARCHAR(160) NULL,`.
- **Linha 145:** Define coluna, cláusula ou instrução SQL: ``ativo` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 146:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 147:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 148:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 149:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 150:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 151:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 152:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 153:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 154:** Linha em branco para separação visual entre blocos.
- **Linha 155:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 156:** Comentário SQL organizando a seção: `7. AGENDAMENTOS (Entidade Agendamento)`.
- **Linha 157:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 158:** Cria a tabela relacional definida nesta instrução (`agendamentos`) caso ainda não exista.
- **Linha 159:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 160:** Define coluna, cláusula ou instrução SQL: ``candidato_id` INT UNSIGNED NOT NULL,`.
- **Linha 161:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 162:** Define coluna, cláusula ou instrução SQL: ``veiculo_id` INT UNSIGNED NULL,`.
- **Linha 163:** Define coluna, cláusula ou instrução SQL: ``data_hora` DATETIME NOT NULL,`.
- **Linha 164:** Define coluna, cláusula ou instrução SQL: ``data_hora_fim` DATETIME NOT NULL,`.
- **Linha 165:** Define coluna, cláusula ou instrução SQL: ``duracao_minutos` SMALLINT UNSIGNED NOT NULL DEFAULT 60,`.
- **Linha 166:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 167:** Define coluna, cláusula ou instrução SQL: ``ponto_encontro` VARCHAR(255) NOT NULL,`.
- **Linha 168:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 169:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 170:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 171:** Define coluna, cláusula ou instrução SQL: ``data_hora_proposta` DATETIME NULL,`.
- **Linha 172:** Define coluna, cláusula ou instrução SQL: ``data_hora_fim_proposta` DATETIME NULL,`.
- **Linha 173:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 174:** Define coluna, cláusula ou instrução SQL: ``motivo_alteracao` TEXT NULL,`.
- **Linha 175:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 176:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 177:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 178:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 179:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 180:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 181:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 182:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 183:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 184:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 185:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 186:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 187:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 188:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 189:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 190:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 191:** Linha em branco para separação visual entre blocos.
- **Linha 192:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 193:** Comentário SQL organizando a seção: `8. PAGAMENTOS (Entidade Pagamento — Agendamento 1 : 0..1 no MVP)`.
- **Linha 194:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 195:** Cria a tabela relacional definida nesta instrução (`pagamentos`) caso ainda não exista.
- **Linha 196:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 197:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 198:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 199:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 200:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 201:** Define coluna, cláusula ou instrução SQL: ``percentual_taxa` DECIMAL(5,2) NOT NULL DEFAULT 10.00,`.
- **Linha 202:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 203:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 204:** Define coluna, cláusula ou instrução SQL: ``provedor` VARCHAR(60) NOT NULL DEFAULT 'MockPaymentProvider',`.
- **Linha 205:** Define coluna, cláusula ou instrução SQL: ``transacao_externa_id` VARCHAR(100) NOT NULL,`.
- **Linha 206:** Define coluna, cláusula ou instrução SQL: ``evento_idempotencia` VARCHAR(120) NULL,`.
- **Linha 207:** Define coluna, cláusula ou instrução SQL: ``demonstrativo` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 208:** Define coluna, cláusula ou instrução SQL: ``confirmado_em` DATETIME NULL,`.
- **Linha 209:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 210:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 211:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 212:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 213:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 214:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 215:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 216:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 217:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 218:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 219:** Linha em branco para separação visual entre blocos.
- **Linha 220:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 221:** Comentário SQL organizando a seção: `9. REGISTROS_AULA (Entidade RegistroAula — Agendamento 1 : 0..1)`.
- **Linha 222:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 223:** Cria a tabela relacional definida nesta instrução (`registros_aula`) caso ainda não exista.
- **Linha 224:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 225:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 226:** Define coluna, cláusula ou instrução SQL: ``hora_inicio_real` DATETIME NOT NULL,`.
- **Linha 227:** Define coluna, cláusula ou instrução SQL: ``hora_fim_real` DATETIME NULL,`.
- **Linha 228:** Define coluna, cláusula ou instrução SQL: ``exercicios` TEXT NULL,`.
- **Linha 229:** Define coluna, cláusula ou instrução SQL: ``pontos_melhoria` TEXT NULL,`.
- **Linha 230:** Define coluna, cláusula ou instrução SQL: ``observacoes` TEXT NULL,`.
- **Linha 231:** Define coluna, cláusula ou instrução SQL: ``concluido_em` DATETIME NULL,`.
- **Linha 232:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 233:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 234:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 235:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 236:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 237:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 238:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 239:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 240:** Linha em branco para separação visual entre blocos.
- **Linha 241:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 242:** Comentário SQL organizando a seção: `10. AVALIACOES (Entidade Avaliacao — Agendamento 1 : 0..1)`.
- **Linha 243:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 244:** Cria a tabela relacional definida nesta instrução (`avaliacoes`) caso ainda não exista.
- **Linha 245:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 246:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 247:** Define coluna, cláusula ou instrução SQL: ``candidato_id` INT UNSIGNED NOT NULL,`.
- **Linha 248:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 249:** Define coluna, cláusula ou instrução SQL: ``nota` TINYINT UNSIGNED NOT NULL,`.
- **Linha 250:** Define coluna, cláusula ou instrução SQL: ``comentario` TEXT NULL,`.
- **Linha 251:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 252:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 253:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 254:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 255:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 256:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 257:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 258:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 259:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 260:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 261:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 262:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 263:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 264:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 265:** Linha em branco para separação visual entre blocos.
- **Linha 266:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 267:** Comentário SQL organizando a seção: `11. MENSAGENS (Entidade Mensagem — Agendamento 1 : N)`.
- **Linha 268:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 269:** Cria a tabela relacional definida nesta instrução (`mensagens`) caso ainda não exista.
- **Linha 270:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 271:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 272:** Define coluna, cláusula ou instrução SQL: ``remetente_id` INT UNSIGNED NOT NULL,`.
- **Linha 273:** Define coluna, cláusula ou instrução SQL: ``conteudo` TEXT NOT NULL,`.
- **Linha 274:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 275:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 276:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 277:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 278:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 279:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 280:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 281:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 282:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 283:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 284:** Linha em branco para separação visual entre blocos.
- **Linha 285:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 286:** Comentário SQL organizando a seção: `12. DENUNCIAS (Entidade Denuncia — Agendamento 0..1 : N)`.
- **Linha 287:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 288:** Cria a tabela relacional definida nesta instrução (`denuncias`) caso ainda não exista.
- **Linha 289:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 290:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NULL,`.
- **Linha 291:** Define coluna, cláusula ou instrução SQL: ``autor_id` INT UNSIGNED NOT NULL,`.
- **Linha 292:** Define coluna, cláusula ou instrução SQL: ``denunciado_id` INT UNSIGNED NULL,`.
- **Linha 293:** Define coluna, cláusula ou instrução SQL: ``motivo` VARCHAR(200) NOT NULL,`.
- **Linha 294:** Define coluna, cláusula ou instrução SQL: ``descricao` TEXT NOT NULL,`.
- **Linha 295:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 296:** Define coluna, cláusula ou instrução SQL: ``justificativa_admin` TEXT NULL,`.
- **Linha 297:** Define coluna, cláusula ou instrução SQL: ``analisado_por` INT UNSIGNED NULL,`.
- **Linha 298:** Define coluna, cláusula ou instrução SQL: ``analisado_em` DATETIME NULL,`.
- **Linha 299:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 300:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 301:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 302:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 303:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 304:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 305:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 306:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 307:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 308:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 309:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 310:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 311:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 312:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 313:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 314:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 315:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 316:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 317:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 318:** Linha em branco para separação visual entre blocos.
- **Linha 319:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 320:** Comentário SQL organizando a seção: `13. AUDITORIA (Entidade Auditoria — Usuario 1 : N)`.
- **Linha 321:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 322:** Cria a tabela relacional definida nesta instrução (`auditoria`) caso ainda não exista.
- **Linha 323:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 324:** Define coluna, cláusula ou instrução SQL: ``responsavel_id` INT UNSIGNED NULL,`.
- **Linha 325:** Define coluna, cláusula ou instrução SQL: ``entidade` VARCHAR(60) NOT NULL,`.
- **Linha 326:** Define coluna, cláusula ou instrução SQL: ``entidade_id` VARCHAR(60) NOT NULL,`.
- **Linha 327:** Define coluna, cláusula ou instrução SQL: ``acao` VARCHAR(100) NOT NULL,`.
- **Linha 328:** Define coluna, cláusula ou instrução SQL: ``detalhes` TEXT NULL,`.
- **Linha 329:** Define coluna, cláusula ou instrução SQL: ``ip_origem` VARCHAR(64) NULL,`.
- **Linha 330:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 331:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 332:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 333:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 334:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 335:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 336:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 337:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 338:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 339:** Linha em branco para separação visual entre blocos.
- **Linha 340:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 341:** Comentário SQL organizando a seção: `14. HISTORICO_AGENDAMENTOS (Tabela auxiliar para rastreabilidade de mudanças)`.
- **Linha 342:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 343:** Cria a tabela relacional definida nesta instrução (`historico_agendamentos`) caso ainda não exista.
- **Linha 344:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 345:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 346:** Define coluna, cláusula ou instrução SQL: ``usuario_id` INT UNSIGNED NULL,`.
- **Linha 347:** Define coluna, cláusula ou instrução SQL: ``status_anterior` VARCHAR(40) NULL,`.
- **Linha 348:** Define coluna, cláusula ou instrução SQL: ``status_novo` VARCHAR(40) NOT NULL,`.
- **Linha 349:** Define coluna, cláusula ou instrução SQL: ``data_hora_anterior` DATETIME NULL,`.
- **Linha 350:** Define coluna, cláusula ou instrução SQL: ``data_hora_nova` DATETIME NULL,`.
- **Linha 351:** Define coluna, cláusula ou instrução SQL: ``observacao` TEXT NULL,`.
- **Linha 352:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 353:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 354:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 355:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 356:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 357:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 358:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 359:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 360:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 361:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 362:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `database/schema.sql`

- **Caminho completo:** `database/schema.sql`
- **Total de linhas:** 362
- **Finalidade:** Define a estrutura relacional completa do banco `autoconecta` (13 entidades do modelo lógico + tabela auxiliar de histórico), chaves primárias, estrangeiras, índices e tipos DECIMAL para valores financeiros.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Consumido por `backend/src/database/init.ts` e executado no MariaDB/MySQL do XAMPP.
- **Regras de negócio relacionadas:** RN01–RN07 (integridade referencial, unicidade de avaliação/pagamento por agendamento, valores em DECIMAL).
- **Exemplo prático de utilização:** Executado automaticamente via `npm run db:init` ou importado no phpMyAdmin.

### Código numerado

```sql
   1 | -- =============================================================================
   2 | -- AutoConecta (UEPB) — Schema Relacional V1.0
   3 | -- Compatível com MySQL 8+ e MariaDB 10.4+ (XAMPP)
   4 | -- Engine: InnoDB | Charset: utf8mb4 | Valores monetários em DECIMAL(10,2)
   5 | -- =============================================================================
   6 | 
   7 | CREATE DATABASE IF NOT EXISTS `autoconecta`
   8 |   CHARACTER SET utf8mb4
   9 |   COLLATE utf8mb4_unicode_ci;
  10 | 
  11 | USE `autoconecta`;
  12 | 
  13 | -- -----------------------------------------------------------------------------
  14 | -- 1. USUARIOS (Entidade Usuario)
  15 | -- -----------------------------------------------------------------------------
  16 | CREATE TABLE IF NOT EXISTS `usuarios` (
  17 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  18 |   `nome` VARCHAR(120) NOT NULL,
  19 |   `email` VARCHAR(160) NOT NULL,
  20 |   `senha_hash` VARCHAR(255) NOT NULL,
  21 |   `telefone` VARCHAR(30) NOT NULL,
  22 |   `municipio` VARCHAR(100) NOT NULL,
  23 |   `uf` CHAR(2) NOT NULL,
  24 |   `perfil` ENUM('CANDIDATO', 'INSTRUTOR', 'ADMIN') NOT NULL,
  25 |   `status_conta` ENUM('ATIVO', 'INATIVO', 'SUSPENSO') NOT NULL DEFAULT 'ATIVO',
  26 |   `avatar_url` VARCHAR(255) NULL,
  27 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  28 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  29 |   PRIMARY KEY (`id`),
  30 |   UNIQUE KEY `uq_usuarios_email` (`email`),
  31 |   KEY `idx_usuarios_perfil` (`perfil`),
  32 |   KEY `idx_usuarios_municipio_uf` (`municipio`, `uf`)
  33 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  34 | 
  35 | -- -----------------------------------------------------------------------------
  36 | -- 2. CANDIDATOS (Entidade Candidato — Usuario 1 : 0..1 Candidato)
  37 | -- -----------------------------------------------------------------------------
  38 | CREATE TABLE IF NOT EXISTS `candidatos` (
  39 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  40 |   `usuario_id` INT UNSIGNED NOT NULL,
  41 |   `objetivo` ENUM('PRIMEIRA_HABILITACAO', 'REFORCO_EXAME_PRATICO', 'APRIMORAMENTO_RETOMADA') NOT NULL DEFAULT 'PRIMEIRA_HABILITACAO',
  42 |   `categoria` ENUM('A', 'B', 'AB', 'C', 'D', 'E') NOT NULL DEFAULT 'B',
  43 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  44 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  45 |   PRIMARY KEY (`id`),
  46 |   UNIQUE KEY `uq_candidatos_usuario` (`usuario_id`),
  47 |   CONSTRAINT `fk_candidatos_usuario`
  48 |     FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
  49 |     ON DELETE CASCADE ON UPDATE CASCADE
  50 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  51 | 
  52 | -- -----------------------------------------------------------------------------
  53 | -- 3. INSTRUTORES (Entidade Instrutor — Usuario 1 : 0..1 Instrutor)
  54 | -- -----------------------------------------------------------------------------
  55 | CREATE TABLE IF NOT EXISTS `instrutores` (
  56 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  57 |   `usuario_id` INT UNSIGNED NOT NULL,
  58 |   `status_validacao` ENUM('PENDENTE', 'APROVADO', 'CORRECAO_SOLICITADA', 'RECUSADO') NOT NULL DEFAULT 'PENDENTE',
  59 |   `preco_hora` DECIMAL(10,2) NOT NULL DEFAULT 80.00,
  60 |   `nota_media` DECIMAL(3,2) NOT NULL DEFAULT 0.00,
  61 |   `total_avaliacoes` INT UNSIGNED NOT NULL DEFAULT 0,
  62 |   `regiao_atuacao` VARCHAR(160) NOT NULL DEFAULT '',
  63 |   `bio` TEXT NULL,
  64 |   `autorizacao_numero` VARCHAR(80) NULL,
  65 |   `autorizacao_validade` DATE NULL,
  66 |   `justificativa_validacao` TEXT NULL,
  67 |   `validado_por` INT UNSIGNED NULL,
  68 |   `validado_em` DATETIME NULL,
  69 |   `aceita_solicitacoes` TINYINT(1) NOT NULL DEFAULT 1,
  70 |   `atende_sem_veiculo` TINYINT(1) NOT NULL DEFAULT 0,
  71 |   `latitude` DECIMAL(10,7) NULL,
  72 |   `longitude` DECIMAL(10,7) NULL,
  73 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  74 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  75 |   PRIMARY KEY (`id`),
  76 |   UNIQUE KEY `uq_instrutores_usuario` (`usuario_id`),
  77 |   KEY `idx_instrutores_validacao` (`status_validacao`, `autorizacao_validade`),
  78 |   KEY `idx_instrutores_preco` (`preco_hora`),
  79 |   KEY `idx_instrutores_nota` (`nota_media`),
  80 |   CONSTRAINT `fk_instrutores_usuario`
  81 |     FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
  82 |     ON DELETE CASCADE ON UPDATE CASCADE,
  83 |   CONSTRAINT `fk_instrutores_validado_por`
  84 |     FOREIGN KEY (`validado_por`) REFERENCES `usuarios` (`id`)
  85 |     ON DELETE SET NULL ON UPDATE CASCADE
  86 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
  87 | 
  88 | -- -----------------------------------------------------------------------------
  89 | -- 4. DOCUMENTOS_INSTRUTOR (Entidade DocumentoInstrutor — Instrutor 1 : N)
  90 | -- -----------------------------------------------------------------------------
  91 | CREATE TABLE IF NOT EXISTS `documentos_instrutor` (
  92 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  93 |   `instrutor_id` INT UNSIGNED NOT NULL,
  94 |   `tipo` ENUM('CREDENCIAL_INSTRUTOR', 'CNH_PROFISSIONAL', 'DOCUMENTO_VEICULO', 'COMPROVANTE_RESIDENCIA', 'OUTRO') NOT NULL,
  95 |   `status` ENUM('PENDENTE', 'APROVADO', 'CORRECAO_SOLICITADA', 'RECUSADO') NOT NULL DEFAULT 'PENDENTE',
  96 |   `nome_original` VARCHAR(255) NOT NULL,
  97 |   `nome_armazenado` VARCHAR(255) NOT NULL,
  98 |   `caminho_privado` VARCHAR(500) NOT NULL,
  99 |   `mime_type` VARCHAR(100) NOT NULL,
 100 |   `tamanho_bytes` INT UNSIGNED NOT NULL,
 101 |   `observacao_admin` TEXT NULL,
 102 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 103 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 104 |   PRIMARY KEY (`id`),
 105 |   KEY `idx_doc_instrutor` (`instrutor_id`, `status`),
 106 |   CONSTRAINT `fk_doc_instrutor`
 107 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 108 |     ON DELETE CASCADE ON UPDATE CASCADE
 109 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 110 | 
 111 | -- -----------------------------------------------------------------------------
 112 | -- 5. VEICULOS (Entidade Veiculo — Instrutor 1 : N)
 113 | -- -----------------------------------------------------------------------------
 114 | CREATE TABLE IF NOT EXISTS `veiculos` (
 115 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 116 |   `instrutor_id` INT UNSIGNED NOT NULL,
 117 |   `modelo` VARCHAR(120) NOT NULL,
 118 |   `ano` SMALLINT UNSIGNED NOT NULL,
 119 |   `placa` VARCHAR(15) NOT NULL,
 120 |   `cambio` ENUM('MANUAL', 'AUTOMATICO') NOT NULL DEFAULT 'MANUAL',
 121 |   `documento_info` VARCHAR(255) NULL,
 122 |   `ativo` TINYINT(1) NOT NULL DEFAULT 1,
 123 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 124 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 125 |   PRIMARY KEY (`id`),
 126 |   UNIQUE KEY `uq_veiculos_placa` (`placa`),
 127 |   KEY `idx_veiculos_instrutor` (`instrutor_id`, `ativo`),
 128 |   KEY `idx_veiculos_cambio` (`cambio`),
 129 |   CONSTRAINT `fk_veiculos_instrutor`
 130 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 131 |     ON DELETE CASCADE ON UPDATE CASCADE
 132 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 133 | 
 134 | -- -----------------------------------------------------------------------------
 135 | -- 6. DISPONIBILIDADES (Entidade Disponibilidade — Instrutor 1 : N)
 136 | -- dia_semana: 0=Domingo, 1=Segunda, 2=Terça, 3=Quarta, 4=Quinta, 5=Sexta, 6=Sábado
 137 | -- -----------------------------------------------------------------------------
 138 | CREATE TABLE IF NOT EXISTS `disponibilidades` (
 139 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 140 |   `instrutor_id` INT UNSIGNED NOT NULL,
 141 |   `dia_semana` TINYINT UNSIGNED NOT NULL,
 142 |   `hora_inicio` TIME NOT NULL,
 143 |   `hora_fim` TIME NOT NULL,
 144 |   `regiao_atendimento` VARCHAR(160) NULL,
 145 |   `ativo` TINYINT(1) NOT NULL DEFAULT 1,
 146 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 147 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 148 |   PRIMARY KEY (`id`),
 149 |   KEY `idx_disp_instrutor_dia` (`instrutor_id`, `dia_semana`, `ativo`),
 150 |   CONSTRAINT `fk_disp_instrutor`
 151 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 152 |     ON DELETE CASCADE ON UPDATE CASCADE
 153 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 154 | 
 155 | -- -----------------------------------------------------------------------------
 156 | -- 7. AGENDAMENTOS (Entidade Agendamento)
 157 | -- -----------------------------------------------------------------------------
 158 | CREATE TABLE IF NOT EXISTS `agendamentos` (
 159 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 160 |   `candidato_id` INT UNSIGNED NOT NULL,
 161 |   `instrutor_id` INT UNSIGNED NOT NULL,
 162 |   `veiculo_id` INT UNSIGNED NULL,
 163 |   `data_hora` DATETIME NOT NULL,
 164 |   `data_hora_fim` DATETIME NOT NULL,
 165 |   `duracao_minutos` SMALLINT UNSIGNED NOT NULL DEFAULT 60,
 166 |   `tipo_servico` ENUM('AULA_AVULSA', 'REFORCO_EXAME', 'DIRECAO_URBANA', 'BALIZA_MANOBRAS', 'RODOVIA') NOT NULL DEFAULT 'AULA_AVULSA',
 167 |   `ponto_encontro` VARCHAR(255) NOT NULL,
 168 |   `preco_contratado` DECIMAL(10,2) NOT NULL,
 169 |   `status` ENUM('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO', 'RECUSADO', 'CONCLUIDO', 'CANCELADO') NOT NULL DEFAULT 'SOLICITADO',
 170 |   `status_anterior` ENUM('SOLICITADO', 'CONFIRMADO', 'REAGENDAMENTO_PROPOSTO', 'RECUSADO', 'CONCLUIDO', 'CANCELADO') NULL,
 171 |   `data_hora_proposta` DATETIME NULL,
 172 |   `data_hora_fim_proposta` DATETIME NULL,
 173 |   `proposto_por` ENUM('CANDIDATO', 'INSTRUTOR') NULL,
 174 |   `motivo_alteracao` TEXT NULL,
 175 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 176 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 177 |   PRIMARY KEY (`id`),
 178 |   KEY `idx_agend_candidato` (`candidato_id`, `data_hora`),
 179 |   KEY `idx_agend_instrutor_data` (`instrutor_id`, `data_hora`, `data_hora_fim`, `status`),
 180 |   KEY `idx_agend_status` (`status`),
 181 |   CONSTRAINT `fk_agend_candidato`
 182 |     FOREIGN KEY (`candidato_id`) REFERENCES `candidatos` (`id`)
 183 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 184 |   CONSTRAINT `fk_agend_instrutor`
 185 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 186 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 187 |   CONSTRAINT `fk_agend_veiculo`
 188 |     FOREIGN KEY (`veiculo_id`) REFERENCES `veiculos` (`id`)
 189 |     ON DELETE SET NULL ON UPDATE CASCADE
 190 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 191 | 
 192 | -- -----------------------------------------------------------------------------
 193 | -- 8. PAGAMENTOS (Entidade Pagamento — Agendamento 1 : 0..1 no MVP)
 194 | -- -----------------------------------------------------------------------------
 195 | CREATE TABLE IF NOT EXISTS `pagamentos` (
 196 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 197 |   `agendamento_id` INT UNSIGNED NOT NULL,
 198 |   `valor_total` DECIMAL(10,2) NOT NULL,
 199 |   `taxa_plataforma` DECIMAL(10,2) NOT NULL,
 200 |   `valor_liquido` DECIMAL(10,2) NOT NULL,
 201 |   `percentual_taxa` DECIMAL(5,2) NOT NULL DEFAULT 10.00,
 202 |   `meio_pagamento` ENUM('PIX_DEMO', 'CARTAO_DEMO', 'BOLETO_DEMO') NOT NULL,
 203 |   `status` ENUM('AGUARDANDO_CONFIRMACAO', 'CONFIRMADO', 'RECUSADO', 'CANCELADO', 'ESTORNADO') NOT NULL DEFAULT 'AGUARDANDO_CONFIRMACAO',
 204 |   `provedor` VARCHAR(60) NOT NULL DEFAULT 'MockPaymentProvider',
 205 |   `transacao_externa_id` VARCHAR(100) NOT NULL,
 206 |   `evento_idempotencia` VARCHAR(120) NULL,
 207 |   `demonstrativo` TINYINT(1) NOT NULL DEFAULT 1,
 208 |   `confirmado_em` DATETIME NULL,
 209 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 210 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 211 |   PRIMARY KEY (`id`),
 212 |   UNIQUE KEY `uq_pagamentos_agendamento` (`agendamento_id`),
 213 |   UNIQUE KEY `uq_pagamentos_transacao` (`transacao_externa_id`),
 214 |   KEY `idx_pag_status` (`status`),
 215 |   CONSTRAINT `fk_pag_agendamento`
 216 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 217 |     ON DELETE RESTRICT ON UPDATE CASCADE
 218 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 219 | 
 220 | -- -----------------------------------------------------------------------------
 221 | -- 9. REGISTROS_AULA (Entidade RegistroAula — Agendamento 1 : 0..1)
 222 | -- -----------------------------------------------------------------------------
 223 | CREATE TABLE IF NOT EXISTS `registros_aula` (
 224 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 225 |   `agendamento_id` INT UNSIGNED NOT NULL,
 226 |   `hora_inicio_real` DATETIME NOT NULL,
 227 |   `hora_fim_real` DATETIME NULL,
 228 |   `exercicios` TEXT NULL,
 229 |   `pontos_melhoria` TEXT NULL,
 230 |   `observacoes` TEXT NULL,
 231 |   `concluido_em` DATETIME NULL,
 232 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 233 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 234 |   PRIMARY KEY (`id`),
 235 |   UNIQUE KEY `uq_registro_agendamento` (`agendamento_id`),
 236 |   CONSTRAINT `fk_registro_agendamento`
 237 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 238 |     ON DELETE RESTRICT ON UPDATE CASCADE
 239 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 240 | 
 241 | -- -----------------------------------------------------------------------------
 242 | -- 10. AVALIACOES (Entidade Avaliacao — Agendamento 1 : 0..1)
 243 | -- -----------------------------------------------------------------------------
 244 | CREATE TABLE IF NOT EXISTS `avaliacoes` (
 245 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 246 |   `agendamento_id` INT UNSIGNED NOT NULL,
 247 |   `candidato_id` INT UNSIGNED NOT NULL,
 248 |   `instrutor_id` INT UNSIGNED NOT NULL,
 249 |   `nota` TINYINT UNSIGNED NOT NULL,
 250 |   `comentario` TEXT NULL,
 251 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 252 |   PRIMARY KEY (`id`),
 253 |   UNIQUE KEY `uq_avaliacao_agendamento` (`agendamento_id`),
 254 |   KEY `idx_aval_instrutor` (`instrutor_id`),
 255 |   CONSTRAINT `fk_aval_agendamento`
 256 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 257 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 258 |   CONSTRAINT `fk_aval_candidato`
 259 |     FOREIGN KEY (`candidato_id`) REFERENCES `candidatos` (`id`)
 260 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 261 |   CONSTRAINT `fk_aval_instrutor`
 262 |     FOREIGN KEY (`instrutor_id`) REFERENCES `instrutores` (`id`)
 263 |     ON DELETE RESTRICT ON UPDATE CASCADE
 264 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 265 | 
 266 | -- -----------------------------------------------------------------------------
 267 | -- 11. MENSAGENS (Entidade Mensagem — Agendamento 1 : N)
 268 | -- -----------------------------------------------------------------------------
 269 | CREATE TABLE IF NOT EXISTS `mensagens` (
 270 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 271 |   `agendamento_id` INT UNSIGNED NOT NULL,
 272 |   `remetente_id` INT UNSIGNED NOT NULL,
 273 |   `conteudo` TEXT NOT NULL,
 274 |   `data_envio` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 275 |   PRIMARY KEY (`id`),
 276 |   KEY `idx_msg_agendamento_data` (`agendamento_id`, `data_envio`),
 277 |   CONSTRAINT `fk_msg_agendamento`
 278 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 279 |     ON DELETE CASCADE ON UPDATE CASCADE,
 280 |   CONSTRAINT `fk_msg_remetente`
 281 |     FOREIGN KEY (`remetente_id`) REFERENCES `usuarios` (`id`)
 282 |     ON DELETE RESTRICT ON UPDATE CASCADE
 283 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 284 | 
 285 | -- -----------------------------------------------------------------------------
 286 | -- 12. DENUNCIAS (Entidade Denuncia — Agendamento 0..1 : N)
 287 | -- -----------------------------------------------------------------------------
 288 | CREATE TABLE IF NOT EXISTS `denuncias` (
 289 |   `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,
 290 |   `agendamento_id` INT UNSIGNED NULL,
 291 |   `autor_id` INT UNSIGNED NOT NULL,
 292 |   `denunciado_id` INT UNSIGNED NULL,
 293 |   `motivo` VARCHAR(200) NOT NULL,
 294 |   `descricao` TEXT NOT NULL,
 295 |   `status` ENUM('ABERTA', 'EM_ANALISE', 'RESOLVIDA', 'ARQUIVADA') NOT NULL DEFAULT 'ABERTA',
 296 |   `justificativa_admin` TEXT NULL,
 297 |   `analisado_por` INT UNSIGNED NULL,
 298 |   `analisado_em` DATETIME NULL,
 299 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 300 |   `atualizado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
 301 |   PRIMARY KEY (`id`),
 302 |   KEY `idx_denuncias_status` (`status`),
 303 |   KEY `idx_denuncias_autor` (`autor_id`),
 304 |   KEY `idx_denuncias_agendamento` (`agendamento_id`),
 305 |   CONSTRAINT `fk_denuncia_agendamento`
 306 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 307 |     ON DELETE SET NULL ON UPDATE CASCADE,
 308 |   CONSTRAINT `fk_denuncia_autor`
 309 |     FOREIGN KEY (`autor_id`) REFERENCES `usuarios` (`id`)
 310 |     ON DELETE RESTRICT ON UPDATE CASCADE,
 311 |   CONSTRAINT `fk_denuncia_denunciado`
 312 |     FOREIGN KEY (`denunciado_id`) REFERENCES `usuarios` (`id`)
 313 |     ON DELETE SET NULL ON UPDATE CASCADE,
 314 |   CONSTRAINT `fk_denuncia_analisado_por`
 315 |     FOREIGN KEY (`analisado_por`) REFERENCES `usuarios` (`id`)
 316 |     ON DELETE SET NULL ON UPDATE CASCADE
 317 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 318 | 
 319 | -- -----------------------------------------------------------------------------
 320 | -- 13. AUDITORIA (Entidade Auditoria — Usuario 1 : N)
 321 | -- -----------------------------------------------------------------------------
 322 | CREATE TABLE IF NOT EXISTS `auditoria` (
 323 |   `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
 324 |   `responsavel_id` INT UNSIGNED NULL,
 325 |   `entidade` VARCHAR(60) NOT NULL,
 326 |   `entidade_id` VARCHAR(60) NOT NULL,
 327 |   `acao` VARCHAR(100) NOT NULL,
 328 |   `detalhes` TEXT NULL,
 329 |   `ip_origem` VARCHAR(64) NULL,
 330 |   `data_hora` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 331 |   PRIMARY KEY (`id`),
 332 |   KEY `idx_audit_data` (`data_hora`),
 333 |   KEY `idx_audit_entidade` (`entidade`, `entidade_id`),
 334 |   KEY `idx_audit_responsavel` (`responsavel_id`),
 335 |   CONSTRAINT `fk_audit_responsavel`
 336 |     FOREIGN KEY (`responsavel_id`) REFERENCES `usuarios` (`id`)
 337 |     ON DELETE SET NULL ON UPDATE CASCADE
 338 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 339 | 
 340 | -- -----------------------------------------------------------------------------
 341 | -- 14. HISTORICO_AGENDAMENTOS (Tabela auxiliar para rastreabilidade de mudanças)
 342 | -- -----------------------------------------------------------------------------
 343 | CREATE TABLE IF NOT EXISTS `historico_agendamentos` (
 344 |   `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
 345 |   `agendamento_id` INT UNSIGNED NOT NULL,
 346 |   `usuario_id` INT UNSIGNED NULL,
 347 |   `status_anterior` VARCHAR(40) NULL,
 348 |   `status_novo` VARCHAR(40) NOT NULL,
 349 |   `data_hora_anterior` DATETIME NULL,
 350 |   `data_hora_nova` DATETIME NULL,
 351 |   `observacao` TEXT NULL,
 352 |   `criado_em` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
 353 |   PRIMARY KEY (`id`),
 354 |   KEY `idx_hist_agend` (`agendamento_id`, `criado_em`),
 355 |   CONSTRAINT `fk_hist_agendamento`
 356 |     FOREIGN KEY (`agendamento_id`) REFERENCES `agendamentos` (`id`)
 357 |     ON DELETE CASCADE ON UPDATE CASCADE,
 358 |   CONSTRAINT `fk_hist_usuario`
 359 |     FOREIGN KEY (`usuario_id`) REFERENCES `usuarios` (`id`)
 360 |     ON DELETE SET NULL ON UPDATE CASCADE
 361 | ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
 362 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário SQL organizando a seção: `=============================================================================`.
- **Linha 2:** Comentário SQL organizando a seção: `AutoConecta (UEPB) — Schema Relacional V1.0`.
- **Linha 3:** Comentário SQL organizando a seção: `Compatível com MySQL 8+ e MariaDB 10.4+ (XAMPP)`.
- **Linha 4:** Comentário SQL organizando a seção: `Engine: InnoDB | Charset: utf8mb4 | Valores monetários em DECIMAL(10,2)`.
- **Linha 5:** Comentário SQL organizando a seção: `=============================================================================`.
- **Linha 6:** Linha em branco para separação visual entre blocos.
- **Linha 7:** Cria o banco de dados `autoconecta` caso ainda não exista, preservando execução idempotente.
- **Linha 8:** Define coluna, cláusula ou instrução SQL: `CHARACTER SET utf8mb4`.
- **Linha 9:** Define coluna, cláusula ou instrução SQL: `COLLATE utf8mb4_unicode_ci;`.
- **Linha 10:** Linha em branco para separação visual entre blocos.
- **Linha 11:** Seleciona o banco `autoconecta` como contexto ativo para criação das tabelas.
- **Linha 12:** Linha em branco para separação visual entre blocos.
- **Linha 13:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 14:** Comentário SQL organizando a seção: `1. USUARIOS (Entidade Usuario)`.
- **Linha 15:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 16:** Cria a tabela relacional definida nesta instrução (`usuarios`) caso ainda não exista.
- **Linha 17:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 18:** Define coluna, cláusula ou instrução SQL: ``nome` VARCHAR(120) NOT NULL,`.
- **Linha 19:** Define coluna, cláusula ou instrução SQL: ``email` VARCHAR(160) NOT NULL,`.
- **Linha 20:** Define coluna, cláusula ou instrução SQL: ``senha_hash` VARCHAR(255) NOT NULL,`.
- **Linha 21:** Define coluna, cláusula ou instrução SQL: ``telefone` VARCHAR(30) NOT NULL,`.
- **Linha 22:** Define coluna, cláusula ou instrução SQL: ``municipio` VARCHAR(100) NOT NULL,`.
- **Linha 23:** Define coluna, cláusula ou instrução SQL: ``uf` CHAR(2) NOT NULL,`.
- **Linha 24:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 25:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 26:** Define coluna, cláusula ou instrução SQL: ``avatar_url` VARCHAR(255) NULL,`.
- **Linha 27:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 28:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 29:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 30:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 31:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 32:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 33:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 34:** Linha em branco para separação visual entre blocos.
- **Linha 35:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 36:** Comentário SQL organizando a seção: `2. CANDIDATOS (Entidade Candidato — Usuario 1 : 0..1 Candidato)`.
- **Linha 37:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 38:** Cria a tabela relacional definida nesta instrução (`candidatos`) caso ainda não exista.
- **Linha 39:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 40:** Define coluna, cláusula ou instrução SQL: ``usuario_id` INT UNSIGNED NOT NULL,`.
- **Linha 41:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 42:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 43:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 44:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 45:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 46:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 47:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 48:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 49:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 50:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 51:** Linha em branco para separação visual entre blocos.
- **Linha 52:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 53:** Comentário SQL organizando a seção: `3. INSTRUTORES (Entidade Instrutor — Usuario 1 : 0..1 Instrutor)`.
- **Linha 54:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 55:** Cria a tabela relacional definida nesta instrução (`instrutores`) caso ainda não exista.
- **Linha 56:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 57:** Define coluna, cláusula ou instrução SQL: ``usuario_id` INT UNSIGNED NOT NULL,`.
- **Linha 58:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 59:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 60:** Define coluna, cláusula ou instrução SQL: ``nota_media` DECIMAL(3,2) NOT NULL DEFAULT 0.00,`.
- **Linha 61:** Define coluna, cláusula ou instrução SQL: ``total_avaliacoes` INT UNSIGNED NOT NULL DEFAULT 0,`.
- **Linha 62:** Define coluna, cláusula ou instrução SQL: ``regiao_atuacao` VARCHAR(160) NOT NULL DEFAULT '',`.
- **Linha 63:** Define coluna, cláusula ou instrução SQL: ``bio` TEXT NULL,`.
- **Linha 64:** Define coluna, cláusula ou instrução SQL: ``autorizacao_numero` VARCHAR(80) NULL,`.
- **Linha 65:** Define coluna, cláusula ou instrução SQL: ``autorizacao_validade` DATE NULL,`.
- **Linha 66:** Define coluna, cláusula ou instrução SQL: ``justificativa_validacao` TEXT NULL,`.
- **Linha 67:** Define coluna, cláusula ou instrução SQL: ``validado_por` INT UNSIGNED NULL,`.
- **Linha 68:** Define coluna, cláusula ou instrução SQL: ``validado_em` DATETIME NULL,`.
- **Linha 69:** Define coluna, cláusula ou instrução SQL: ``aceita_solicitacoes` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 70:** Define coluna, cláusula ou instrução SQL: ``atende_sem_veiculo` TINYINT(1) NOT NULL DEFAULT 0,`.
- **Linha 71:** Define coluna, cláusula ou instrução SQL: ``latitude` DECIMAL(10,7) NULL,`.
- **Linha 72:** Define coluna, cláusula ou instrução SQL: ``longitude` DECIMAL(10,7) NULL,`.
- **Linha 73:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 74:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 75:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 76:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 77:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 78:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 79:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 80:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 81:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 82:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 83:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 84:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 85:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 86:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 87:** Linha em branco para separação visual entre blocos.
- **Linha 88:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 89:** Comentário SQL organizando a seção: `4. DOCUMENTOS_INSTRUTOR (Entidade DocumentoInstrutor — Instrutor 1 : N)`.
- **Linha 90:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 91:** Cria a tabela relacional definida nesta instrução (`documentos_instrutor`) caso ainda não exista.
- **Linha 92:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 93:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 94:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 95:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 96:** Define coluna, cláusula ou instrução SQL: ``nome_original` VARCHAR(255) NOT NULL,`.
- **Linha 97:** Define coluna, cláusula ou instrução SQL: ``nome_armazenado` VARCHAR(255) NOT NULL,`.
- **Linha 98:** Define coluna, cláusula ou instrução SQL: ``caminho_privado` VARCHAR(500) NOT NULL,`.
- **Linha 99:** Define coluna, cláusula ou instrução SQL: ``mime_type` VARCHAR(100) NOT NULL,`.
- **Linha 100:** Define coluna, cláusula ou instrução SQL: ``tamanho_bytes` INT UNSIGNED NOT NULL,`.
- **Linha 101:** Define coluna, cláusula ou instrução SQL: ``observacao_admin` TEXT NULL,`.
- **Linha 102:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 103:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 104:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 105:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 106:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 107:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 108:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 109:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 110:** Linha em branco para separação visual entre blocos.
- **Linha 111:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 112:** Comentário SQL organizando a seção: `5. VEICULOS (Entidade Veiculo — Instrutor 1 : N)`.
- **Linha 113:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 114:** Cria a tabela relacional definida nesta instrução (`veiculos`) caso ainda não exista.
- **Linha 115:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 116:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 117:** Define coluna, cláusula ou instrução SQL: ``modelo` VARCHAR(120) NOT NULL,`.
- **Linha 118:** Define coluna, cláusula ou instrução SQL: ``ano` SMALLINT UNSIGNED NOT NULL,`.
- **Linha 119:** Define coluna, cláusula ou instrução SQL: ``placa` VARCHAR(15) NOT NULL,`.
- **Linha 120:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 121:** Define coluna, cláusula ou instrução SQL: ``documento_info` VARCHAR(255) NULL,`.
- **Linha 122:** Define coluna, cláusula ou instrução SQL: ``ativo` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 123:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 124:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 125:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 126:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 127:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 128:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 129:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 130:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 131:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 132:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 133:** Linha em branco para separação visual entre blocos.
- **Linha 134:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 135:** Comentário SQL organizando a seção: `6. DISPONIBILIDADES (Entidade Disponibilidade — Instrutor 1 : N)`.
- **Linha 136:** Comentário SQL organizando a seção: `dia_semana: 0=Domingo, 1=Segunda, 2=Terça, 3=Quarta, 4=Quinta, 5=Sexta, 6=Sábado`.
- **Linha 137:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 138:** Cria a tabela relacional definida nesta instrução (`disponibilidades`) caso ainda não exista.
- **Linha 139:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 140:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 141:** Define coluna, cláusula ou instrução SQL: ``dia_semana` TINYINT UNSIGNED NOT NULL,`.
- **Linha 142:** Define coluna, cláusula ou instrução SQL: ``hora_inicio` TIME NOT NULL,`.
- **Linha 143:** Define coluna, cláusula ou instrução SQL: ``hora_fim` TIME NOT NULL,`.
- **Linha 144:** Define coluna, cláusula ou instrução SQL: ``regiao_atendimento` VARCHAR(160) NULL,`.
- **Linha 145:** Define coluna, cláusula ou instrução SQL: ``ativo` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 146:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 147:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 148:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 149:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 150:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 151:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 152:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 153:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 154:** Linha em branco para separação visual entre blocos.
- **Linha 155:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 156:** Comentário SQL organizando a seção: `7. AGENDAMENTOS (Entidade Agendamento)`.
- **Linha 157:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 158:** Cria a tabela relacional definida nesta instrução (`agendamentos`) caso ainda não exista.
- **Linha 159:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 160:** Define coluna, cláusula ou instrução SQL: ``candidato_id` INT UNSIGNED NOT NULL,`.
- **Linha 161:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 162:** Define coluna, cláusula ou instrução SQL: ``veiculo_id` INT UNSIGNED NULL,`.
- **Linha 163:** Define coluna, cláusula ou instrução SQL: ``data_hora` DATETIME NOT NULL,`.
- **Linha 164:** Define coluna, cláusula ou instrução SQL: ``data_hora_fim` DATETIME NOT NULL,`.
- **Linha 165:** Define coluna, cláusula ou instrução SQL: ``duracao_minutos` SMALLINT UNSIGNED NOT NULL DEFAULT 60,`.
- **Linha 166:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 167:** Define coluna, cláusula ou instrução SQL: ``ponto_encontro` VARCHAR(255) NOT NULL,`.
- **Linha 168:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 169:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 170:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 171:** Define coluna, cláusula ou instrução SQL: ``data_hora_proposta` DATETIME NULL,`.
- **Linha 172:** Define coluna, cláusula ou instrução SQL: ``data_hora_fim_proposta` DATETIME NULL,`.
- **Linha 173:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 174:** Define coluna, cláusula ou instrução SQL: ``motivo_alteracao` TEXT NULL,`.
- **Linha 175:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 176:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 177:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 178:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 179:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 180:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 181:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 182:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 183:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 184:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 185:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 186:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 187:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 188:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 189:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 190:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 191:** Linha em branco para separação visual entre blocos.
- **Linha 192:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 193:** Comentário SQL organizando a seção: `8. PAGAMENTOS (Entidade Pagamento — Agendamento 1 : 0..1 no MVP)`.
- **Linha 194:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 195:** Cria a tabela relacional definida nesta instrução (`pagamentos`) caso ainda não exista.
- **Linha 196:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 197:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 198:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 199:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 200:** Define coluna monetária exata (`DECIMAL(10,2)`), evitando erros de arredondamento de ponto flutuante.
- **Linha 201:** Define coluna, cláusula ou instrução SQL: ``percentual_taxa` DECIMAL(5,2) NOT NULL DEFAULT 10.00,`.
- **Linha 202:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 203:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 204:** Define coluna, cláusula ou instrução SQL: ``provedor` VARCHAR(60) NOT NULL DEFAULT 'MockPaymentProvider',`.
- **Linha 205:** Define coluna, cláusula ou instrução SQL: ``transacao_externa_id` VARCHAR(100) NOT NULL,`.
- **Linha 206:** Define coluna, cláusula ou instrução SQL: ``evento_idempotencia` VARCHAR(120) NULL,`.
- **Linha 207:** Define coluna, cláusula ou instrução SQL: ``demonstrativo` TINYINT(1) NOT NULL DEFAULT 1,`.
- **Linha 208:** Define coluna, cláusula ou instrução SQL: ``confirmado_em` DATETIME NULL,`.
- **Linha 209:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 210:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 211:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 212:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 213:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 214:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 215:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 216:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 217:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 218:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 219:** Linha em branco para separação visual entre blocos.
- **Linha 220:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 221:** Comentário SQL organizando a seção: `9. REGISTROS_AULA (Entidade RegistroAula — Agendamento 1 : 0..1)`.
- **Linha 222:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 223:** Cria a tabela relacional definida nesta instrução (`registros_aula`) caso ainda não exista.
- **Linha 224:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 225:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 226:** Define coluna, cláusula ou instrução SQL: ``hora_inicio_real` DATETIME NOT NULL,`.
- **Linha 227:** Define coluna, cláusula ou instrução SQL: ``hora_fim_real` DATETIME NULL,`.
- **Linha 228:** Define coluna, cláusula ou instrução SQL: ``exercicios` TEXT NULL,`.
- **Linha 229:** Define coluna, cláusula ou instrução SQL: ``pontos_melhoria` TEXT NULL,`.
- **Linha 230:** Define coluna, cláusula ou instrução SQL: ``observacoes` TEXT NULL,`.
- **Linha 231:** Define coluna, cláusula ou instrução SQL: ``concluido_em` DATETIME NULL,`.
- **Linha 232:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 233:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 234:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 235:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 236:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 237:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 238:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 239:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 240:** Linha em branco para separação visual entre blocos.
- **Linha 241:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 242:** Comentário SQL organizando a seção: `10. AVALIACOES (Entidade Avaliacao — Agendamento 1 : 0..1)`.
- **Linha 243:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 244:** Cria a tabela relacional definida nesta instrução (`avaliacoes`) caso ainda não exista.
- **Linha 245:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 246:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 247:** Define coluna, cláusula ou instrução SQL: ``candidato_id` INT UNSIGNED NOT NULL,`.
- **Linha 248:** Define coluna, cláusula ou instrução SQL: ``instrutor_id` INT UNSIGNED NOT NULL,`.
- **Linha 249:** Define coluna, cláusula ou instrução SQL: ``nota` TINYINT UNSIGNED NOT NULL,`.
- **Linha 250:** Define coluna, cláusula ou instrução SQL: ``comentario` TEXT NULL,`.
- **Linha 251:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 252:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 253:** Define restrição de unicidade para impedir registros duplicados na coluna indicada.
- **Linha 254:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 255:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 256:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 257:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 258:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 259:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 260:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 261:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 262:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 263:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 264:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 265:** Linha em branco para separação visual entre blocos.
- **Linha 266:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 267:** Comentário SQL organizando a seção: `11. MENSAGENS (Entidade Mensagem — Agendamento 1 : N)`.
- **Linha 268:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 269:** Cria a tabela relacional definida nesta instrução (`mensagens`) caso ainda não exista.
- **Linha 270:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 271:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 272:** Define coluna, cláusula ou instrução SQL: ``remetente_id` INT UNSIGNED NOT NULL,`.
- **Linha 273:** Define coluna, cláusula ou instrução SQL: ``conteudo` TEXT NOT NULL,`.
- **Linha 274:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 275:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 276:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 277:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 278:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 279:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 280:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 281:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 282:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 283:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 284:** Linha em branco para separação visual entre blocos.
- **Linha 285:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 286:** Comentário SQL organizando a seção: `12. DENUNCIAS (Entidade Denuncia — Agendamento 0..1 : N)`.
- **Linha 287:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 288:** Cria a tabela relacional definida nesta instrução (`denuncias`) caso ainda não exista.
- **Linha 289:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 290:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NULL,`.
- **Linha 291:** Define coluna, cláusula ou instrução SQL: ``autor_id` INT UNSIGNED NOT NULL,`.
- **Linha 292:** Define coluna, cláusula ou instrução SQL: ``denunciado_id` INT UNSIGNED NULL,`.
- **Linha 293:** Define coluna, cláusula ou instrução SQL: ``motivo` VARCHAR(200) NOT NULL,`.
- **Linha 294:** Define coluna, cláusula ou instrução SQL: ``descricao` TEXT NOT NULL,`.
- **Linha 295:** Restringe os valores aceitos pelo banco ao domínio enumerado das regras de negócio.
- **Linha 296:** Define coluna, cláusula ou instrução SQL: ``justificativa_admin` TEXT NULL,`.
- **Linha 297:** Define coluna, cláusula ou instrução SQL: ``analisado_por` INT UNSIGNED NULL,`.
- **Linha 298:** Define coluna, cláusula ou instrução SQL: ``analisado_em` DATETIME NULL,`.
- **Linha 299:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 300:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 301:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 302:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 303:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 304:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 305:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 306:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 307:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 308:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 309:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 310:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 311:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 312:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 313:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 314:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 315:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 316:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 317:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 318:** Linha em branco para separação visual entre blocos.
- **Linha 319:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 320:** Comentário SQL organizando a seção: `13. AUDITORIA (Entidade Auditoria — Usuario 1 : N)`.
- **Linha 321:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 322:** Cria a tabela relacional definida nesta instrução (`auditoria`) caso ainda não exista.
- **Linha 323:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 324:** Define coluna, cláusula ou instrução SQL: ``responsavel_id` INT UNSIGNED NULL,`.
- **Linha 325:** Define coluna, cláusula ou instrução SQL: ``entidade` VARCHAR(60) NOT NULL,`.
- **Linha 326:** Define coluna, cláusula ou instrução SQL: ``entidade_id` VARCHAR(60) NOT NULL,`.
- **Linha 327:** Define coluna, cláusula ou instrução SQL: ``acao` VARCHAR(100) NOT NULL,`.
- **Linha 328:** Define coluna, cláusula ou instrução SQL: ``detalhes` TEXT NULL,`.
- **Linha 329:** Define coluna, cláusula ou instrução SQL: ``ip_origem` VARCHAR(64) NULL,`.
- **Linha 330:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 331:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 332:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 333:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 334:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 335:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 336:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 337:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 338:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 339:** Linha em branco para separação visual entre blocos.
- **Linha 340:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 341:** Comentário SQL organizando a seção: `14. HISTORICO_AGENDAMENTOS (Tabela auxiliar para rastreabilidade de mudanças)`.
- **Linha 342:** Comentário SQL organizando a seção: `-----------------------------------------------------------------------------`.
- **Linha 343:** Cria a tabela relacional definida nesta instrução (`historico_agendamentos`) caso ainda não exista.
- **Linha 344:** Configura geração automática sequencial de identificador inteiro positivo.
- **Linha 345:** Define coluna, cláusula ou instrução SQL: ``agendamento_id` INT UNSIGNED NOT NULL,`.
- **Linha 346:** Define coluna, cláusula ou instrução SQL: ``usuario_id` INT UNSIGNED NULL,`.
- **Linha 347:** Define coluna, cláusula ou instrução SQL: ``status_anterior` VARCHAR(40) NULL,`.
- **Linha 348:** Define coluna, cláusula ou instrução SQL: ``status_novo` VARCHAR(40) NOT NULL,`.
- **Linha 349:** Define coluna, cláusula ou instrução SQL: ``data_hora_anterior` DATETIME NULL,`.
- **Linha 350:** Define coluna, cláusula ou instrução SQL: ``data_hora_nova` DATETIME NULL,`.
- **Linha 351:** Define coluna, cláusula ou instrução SQL: ``observacao` TEXT NULL,`.
- **Linha 352:** Registra automaticamente data/hora de criação ou última atualização do registro.
- **Linha 353:** Define a chave primária (identificador único imutável) da tabela.
- **Linha 354:** Cria índice secundário para acelerar consultas filtradas e ordenações.
- **Linha 355:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 356:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 357:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 358:** Declara nome formal de restrição de integridade referencial (chave estrangeira).
- **Linha 359:** Vincula a coluna local à chave primária de outra tabela garantindo integridade relacional.
- **Linha 360:** Define a política referencial de exclusão e atualização em cascata ou restrição.
- **Linha 361:** Fecha a definição da tabela usando engine InnoDB (suporte a transações e chaves estrangeiras) e UTF-8 completo (`utf8mb4`).
- **Linha 362:** Linha em branco para separação visual entre blocos.

---

## Arquivo: `database/seed.sql`

- **Caminho completo:** `database/seed.sql`
- **Total de linhas:** 19
- **Finalidade:** Script SQL auxiliar de referência para carga inicial (seed) do ambiente demonstrativo.
- **Dependências:** Sem importações externas diretas.
- **Relação com outros arquivos:** Consumido por `backend/src/database/init.ts` e executado no MariaDB/MySQL do XAMPP.
- **Regras de negócio relacionadas:** RN01–RN07 (integridade referencial, unicidade de avaliação/pagamento por agendamento, valores em DECIMAL).
- **Exemplo prático de utilização:** Executado automaticamente via `npm run db:init` ou importado no phpMyAdmin.

### Código numerado

```sql
   1 | -- =============================================================================
   2 | -- AutoConecta (UEPB) — Seed SQL de referência (idempotente)
   3 | -- Observação: para garantir hash bcryptjs compatível e geração automática dos
   4 | -- documentos demonstrativos locais em backend/storage/demo/, execute:
   5 | --   npm run db:seed
   6 | -- Este script SQL pode ser executado opcionalmente no phpMyAdmin ou MySQL CLI
   7 | -- após schema.sql. A senha demonstrativa de todas as contas é: AutoConecta@123
   8 | -- =============================================================================
   9 | 
  10 | USE `autoconecta`;
  11 | 
  12 | -- Hash bcrypt (10 rounds) de "AutoConecta@123"
  13 | SET @DEMO_HASH = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';
  14 | 
  15 | -- Observação: o comando `npm run db:seed` gera o hash exato de `AutoConecta@123`
  16 | -- em tempo de execução via bcryptjs e popula todas as 14 tabelas com datas
  17 | -- futuras relativas ao dia da execução.
  18 | SELECT 'Use npm run db:seed para popular os dados demonstrativos completos com datas dinamicas e arquivos locais.' AS aviso;
  19 | 
```

### Explicação linha por linha

- **Linha 1:** Comentário SQL organizando a seção: `=============================================================================`.
- **Linha 2:** Comentário SQL organizando a seção: `AutoConecta (UEPB) — Seed SQL de referência (idempotente)`.
- **Linha 3:** Comentário SQL organizando a seção: `Observação: para garantir hash bcryptjs compatível e geração automática dos`.
- **Linha 4:** Comentário SQL organizando a seção: `documentos demonstrativos locais em backend/storage/demo/, execute:`.
- **Linha 5:** Comentário SQL organizando a seção: `npm run db:seed`.
- **Linha 6:** Comentário SQL organizando a seção: `Este script SQL pode ser executado opcionalmente no phpMyAdmin ou MySQL CLI`.
- **Linha 7:** Comentário SQL organizando a seção: `após schema.sql. A senha demonstrativa de todas as contas é: AutoConecta@123`.
- **Linha 8:** Comentário SQL organizando a seção: `=============================================================================`.
- **Linha 9:** Linha em branco para separação visual entre blocos.
- **Linha 10:** Seleciona o banco `autoconecta` como contexto ativo para criação das tabelas.
- **Linha 11:** Linha em branco para separação visual entre blocos.
- **Linha 12:** Comentário SQL organizando a seção: `Hash bcrypt (10 rounds) de "AutoConecta@123"`.
- **Linha 13:** Define coluna, cláusula ou instrução SQL: `SET @DEMO_HASH = '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi';`.
- **Linha 14:** Linha em branco para separação visual entre blocos.
- **Linha 15:** Comentário SQL organizando a seção: `Observação: o comando `npm run db:seed` gera o hash exato de `AutoConecta@123``.
- **Linha 16:** Comentário SQL organizando a seção: `em tempo de execução via bcryptjs e popula todas as 14 tabelas com datas`.
- **Linha 17:** Comentário SQL organizando a seção: `futuras relativas ao dia da execução.`.
- **Linha 18:** Define coluna, cláusula ou instrução SQL: `SELECT 'Use npm run db:seed para popular os dados demonstrativos completos com datas dinam`.
- **Linha 19:** Linha em branco para separação visual entre blocos.

---
