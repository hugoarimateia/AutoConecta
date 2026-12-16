# Relatório Técnico — AutoConecta V1.0 (UEPB)

## 1. Objetivos do projeto

O projeto acadêmico **AutoConecta** (Universidade Estadual da Paraíba — UEPB) tem como objetivo entregar um protótipo funcional web completo, em três camadas, conectando candidatos à aprendizagem prática de direção a instrutores de trânsito validados internamente, seguindo integralmente o modelo lógico de dados, os protótipos visuais oficiais, as histórias de usuário **US01–US17** e as regras de negócio **RN01–RN07**.

---

## 2. Requisitos e Regras de Negócio Implementados

- **RN01 (Validação profissional e vigência):** Apenas instrutores com `status_validacao = 'APROVADO'`, `autorizacao_validade >= CURDATE()`, `aceita_solicitacoes = 1` e conta `ATIVO` aparecem nas buscas (`GET /api/instrutores`) e podem receber agendamentos (`POST /api/agendamentos`). Instrutores recém-cadastrados iniciam obrigatoriamente em `PENDENTE`.
- **RN02 (Prevenção de sobreposição):** Uso de transação InnoDB com bloqueio pessimista (`SELECT ... FROM instrutores WHERE id = ? FOR UPDATE`) na solicitação, confirmação e aceite de reagendamento, bloqueando qualquer sobreposição de intervalos (`inicioA < fimB AND fimA > inicioB`) e prevenindo solicitações duplicadas.
- **RN03 (Estados identificáveis e transições explícitas):** Fluxo controlado exclusivamente no servidor (`SOLICITADO`, `CONFIRMADO`, `REAGENDAMENTO_PROPOSTO`, `RECUSADO`, `CONCLUIDO`, `CANCELADO`), preservando o horário original confirmado caso uma proposta de reagendamento seja recusada e gravando cada mudança em `historico_agendamentos`.
- **RN04 (Pagamentos demonstrativos controlados):** Interface `PaymentProvider` com implementação local `MockPaymentProvider` ativa apenas com `DEMO_MODE=true`. Valores e taxas (`DECIMAL(10,2)`) são calculados no servidor em centavos inteiros; o cliente nunca envia `pago: true`. Suporte a idempotência por chave de evento.
- **RN05 (Controle de acesso e propriedade):** Middleware `requireAuth` + `requireRoles` + validações de titularidade em agendamentos, mensagens, avaliações, veículos, disponibilidades, documentos privados e denúncias.
- **RN06 (Avaliação pós-conclusão):** Bloqueio `409 Conflict` para avaliações antes de `CONCLUIDO`, limite de uma avaliação por aula (`UNIQUE(agendamento_id)`) e recálculo transacional de `nota_media` e `total_avaliacoes`.
- **RN07 (Caráter interno dos registros):** Todos os relatórios pedagógicos e telas de progresso exibem aviso explícito de que não substituem registros oficiais dos órgãos de trânsito.

---

## 3. Decisões técnicas

- **TypeScript estrito no back-end e front-end** para segurança de contratos e prevenção de regressões.
- **MariaDB 10.4.32 (XAMPP) com InnoDB** sem contêineres ou dependências externas obrigatórias, facilitando a execução imediata no ambiente acadêmico Windows.
- **Identidade visual fiel às referências:** preservação integral da paleta escura (`#101113`, `#1B1C20`, `#2D2F35`, `#FFCA16`), da logo oficial recortada (`frontend/src/assets/logo-autoconecta.png`), sidebar desktop de `232px`, barra inferior mobile com alvos táteis `>= 44px`, modais nativos `<dialog>` e tabelas responsivas.
- **Chat por API REST com polling de 5 segundos (US15):** evita complexidade desnecessária de WebSockets no MVP mantendo atualização automática e histórico persistido no MySQL.

---

## 4. Funcionalidades reais vs. simuladas

### Funcionalidades 100% reais (persistidas no MariaDB/MySQL)
- Autenticação, cadastro público (candidato/instrutor), sessões persistentes em cookies `HttpOnly`, proteção CSRF Double-Submit e RBAC nos três perfis.
- Busca avançada de instrutores aptos com filtros (texto, município, UF, preço, avaliação, câmbio, dia da semana, ordenação) e cálculo de distância aproximada via Haversine quando geolocalização do navegador é autorizada.
- Perfil público, agendamento com cálculo de preço no servidor, confirmação, recusa, cancelamento e reagendamento bidirecional com preservação de horário original.
- CRUD de veículos e disponibilidades com proteção contra exclusão/alteração que invalide aulas confirmadas.
- Registro e conclusão de aulas práticas com disponibilização imediata no painel de progresso do candidato.
- Avaliações 1–5 estrelas pós-conclusão com recálculo automático da nota média.
- Upload local privado e download autenticado de documentos profissionais.
- Chat privado vinculado a agendamentos confirmados/concluídos.
- Denúncias com tratamento administrativo e trilha de auditoria imutável somente leitura.
- Painel financeiro do instrutor calculado dinamicamente a partir das transações gravadas no banco.

### Funcionalidades explicitamente simuladas (caráter acadêmico)
- **Pagamentos (`MockPaymentProvider`):** Pix, Cartão e Boleto demonstrativos com simulação de eventos (`CONFIRMAR`, `RECUSAR`, `CANCELAR`, `ESTORNAR`) e taxa demonstrativa configurável (`PLATFORM_FEE_PERCENT=10`).
- **Mapa da tela inicial (`DemoMap`):** Mapa visual local sem dependência de chaves Google Maps/Mapbox.
- **Credenciais e documentos do seed:** Dados e arquivos `.txt` fictícios exclusivamente para demonstração acadêmica.

---

## 5. Segurança aplicada

- Hashing de senhas com `bcryptjs` (10 rounds); `senha_hash` nunca trafega nas respostas da API.
- Sessão em cookie `HttpOnly` + `SameSite=Lax` com `JWT_SECRET` gerado aleatoriamente no `.env` local.
- Proteção contra CSRF (`X-CSRF-Token` validado com `crypto.timingSafeEqual` + validação de `Origin`/`Referer`).
- Proteção contra SQL Injection por consultas parametrizadas (`mysql2/promise`).
- Proteção contra exposição de erros internos de banco no `errorMiddleware`.
- Upload validado por MIME, extensão e limite de 5 MB, gravado com UUID fora de pasta pública estática.

---

## 6. Resultados de testes e próximos passos

- **Compilação e build:** `npm run typecheck` e `npm run build` concluídos com 0 erros.
- **Testes automatizados (`npm test`):** 24/24 cenários de API + banco aprovados (`0` falhas), além de verificação de persistência pós-reinicialização do servidor, proxy Vite e CRUD de veículos/disponibilidades/perfil/cancelamento.
- **Validação em navegador automatizado (Chrome DevTools):** não executada neste ambiente porque o Chrome local não estava com depuração remota habilitada (`DevToolsActivePort` ausente); registrada honestamente em [TESTES_DE_ACEITACAO.md](TESTES_DE_ACEITACAO.md) e [PENDENCIAS.md](PENDENCIAS.md).
- **Próximos passos:** integração com gateway real via interface `PaymentProvider`, recuperação de senha por e-mail, MFA administrativo, HTTPS em produção, pacotes de aulas e armazenamento de documentos em nuvem.
