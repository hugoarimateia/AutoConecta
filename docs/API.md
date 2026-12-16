# Referência da API REST — AutoConecta V1.0

Base URL local: `http://localhost:3001/api` (ou via proxy do Vite em `http://localhost:5173/api`).

## Segurança e Convenções

- **Autenticação:** Cookie `HttpOnly` (`autoconecta_session`, `SameSite=Lax`).
- **Proteção CSRF:** Todas as operações mutantes autenticadas (`POST`, `PATCH`, `DELETE`) exigem o cabeçalho `X-CSRF-Token` igual ao cookie `autoconecta_csrf` e origem permitida (`Origin`/`Referer`).
- **Códigos HTTP padronizados:** `200` Sucesso, `201` Criado, `400` Entrada inválida (Zod), `401` Não autenticado, `403` Não autorizado / CSRF / RN05, `404` Não encontrado, `409` Conflito de regra de negócio (RN01, RN02, RN04, RN06), `500` Erro interno genérico (sem expor SQL).

---

## 1. Infraestrutura e Autenticação

| Método | Rota | Perfil | Finalidade |
|---|---|---|---|
| `GET` | `/api/health` | Público | Verifica status da API, conexão MariaDB/MySQL e `demoMode`. |
| `POST` | `/api/auth/register` | Público | Cadastra `CANDIDATO` ou `INSTRUTOR` (inicia `PENDENTE`), grava hash bcryptjs e cria sessão. |
| `POST` | `/api/auth/login` | Público | Autentica por e-mail/senha, retorna perfil sem `senha_hash` e define cookies de sessão + CSRF. |
| `POST` | `/api/auth/logout` | Público/Auth | Encerra sessão limpando cookies. |
| `GET` | `/api/auth/me` | Autenticado | Retorna dados completos do usuário autenticado e renova token CSRF se necessário. |

## 2. Usuários e Instrutores

| Método | Rota | Perfil | Finalidade |
|---|---|---|---|
| `GET` | `/api/usuarios/me` | Autenticado | Consulta perfil próprio. |
| `PATCH` | `/api/usuarios/me` | Autenticado | Atualiza nome, telefone, município, UF e (para candidato) objetivo e categoria. |
| `GET` | `/api/instrutores` | Público | Busca instrutores **aptos (RN01)** com filtros `q`, `municipio`, `uf`, `precoMax`, `notaMin`, `cambio`, `diaSemana`, `ordenar`, `lat`, `lng`. |
| `GET` | `/api/instrutores/:id` | Público | Perfil público do instrutor (veículos, disponibilidades, avaliações; sem documentos privados). |
| `GET` | `/api/instrutores/:id/disponibilidade` | Público | Calcula horários livres (`?data=AAAA-MM-DD&duracao=60`) descontando aulas confirmadas. |
| `GET` | `/api/instrutores/:id/avaliacoes` | Público | Lista avaliações públicas recebidas pelo instrutor. |
| `PATCH` | `/api/instrutores/me` | `INSTRUTOR` | Atualiza preço/hora, região, bio, autorização profissional, validade e flags de atendimento. |

## 3. Veículos e Disponibilidades (Instrutor)

| Método | Rota | Perfil | Finalidade |
|---|---|---|---|
| `GET` | `/api/veiculos` | `INSTRUTOR` | Lista veículos do instrutor autenticado. |
| `POST` | `/api/veiculos` | `INSTRUTOR` | Cadastra veículo (`modelo`, `ano`, `placa`, `cambio`, `documento_info`). |
| `PATCH` | `/api/veiculos/:id` | `INSTRUTOR` (dono) | Atualiza dados ou estado ativo do veículo. |
| `DELETE` | `/api/veiculos/:id` | `INSTRUTOR` (dono) | Remove veículo (bloqueado com `409` se houver agendamentos ativos vinculados). |
| `GET` | `/api/disponibilidades` | `INSTRUTOR` | Lista janelas semanais do instrutor. |
| `POST` | `/api/disponibilidades` | `INSTRUTOR` | Cria janela (`dia_semana`, `hora_inicio`, `hora_fim`, `regiao_atendimento`). Bloqueia intervalo `< 60 min` ou sobreposição. |
| `PATCH` | `/api/disponibilidades/:id` | `INSTRUTOR` (dono) | Edita janela (bloqueia com `409` se invalidar aula futura confirmada). |
| `DELETE` | `/api/disponibilidades/:id` | `INSTRUTOR` (dono) | Exclui janela (bloqueia com `409` se houver aula futura confirmada na janela). |

## 4. Agendamentos, Aulas, Pagamentos, Avaliações e Mensagens

| Método | Rota | Perfil | Finalidade |
|---|---|---|---|
| `GET` | `/api/agendamentos` | Autenticado | Lista agendamentos do candidato/instrutor (ou todos para admin). Filtro opcional `?status=`. |
| `POST` | `/api/agendamentos` | `CANDIDATO` | Solicita aula (`instrutor_id`, `veiculo_id`, `data_hora`, `duracao_minutos`, `tipo_servico`, `ponto_encontro`). Valida RN01, disponibilidade, RN02 (`FOR UPDATE`) e calcula preço no servidor. |
| `GET` | `/api/agendamentos/:id` | Participante / Admin | Detalhes completos + `historico` de alterações. |
| `PATCH` | `/api/agendamentos/:id/status` | Participante | Transição explícita (`acao`: `CONFIRMAR`, `RECUSAR` para instrutor; `CANCELAR` para participantes). Revalida RN01 e RN02 na confirmação. |
| `POST` | `/api/agendamentos/:id/reagendar` | Participante | Propõe novo horário (`nova_data_hora`, `motivo`) preservando horário original até resposta. |
| `POST` | `/api/agendamentos/:id/responder-reagendamento` | Outra parte | `decisao`: `ACEITAR` (revalida RN02 e atualiza horário) ou `RECUSAR` (restaura `CONFIRMADO` se já existia). |
| `POST` | `/api/agendamentos/:id/iniciar` | `INSTRUTOR` (titular) | Registra `hora_inicio_real` em `registros_aula`. |
| `POST` | `/api/agendamentos/:id/concluir` | `INSTRUTOR` (titular) | Registra `hora_fim_real`, `exercicios`, `pontos_melhoria` e conclui aula (`CONCLUIDO`). |
| `GET` | `/api/registros-aula` | Autenticado | Lista relatórios pedagógicos internos das aulas do usuário (RN07). |
| `POST` | `/api/agendamentos/:id/pagamento` | `CANDIDATO` (titular) | Inicia transação demonstrativa (`PIX_DEMO`, `CARTAO_DEMO`, `BOLETO_DEMO`) com cálculo de taxa no servidor. |
| `GET` | `/api/pagamentos` | Autenticado | Lista pagamentos do usuário; para `INSTRUTOR`, retorna também `resumo` financeiro calculado no MySQL. |
| `POST` | `/api/pagamentos/:id/simular` | Participante / Admin | Processa evento demonstrativo (`CONFIRMAR`, `RECUSAR`, `CANCELAR`, `ESTORNAR`) no `MockPaymentProvider` com idempotência. |
| `POST` | `/api/agendamentos/:id/avaliacao` | `CANDIDATO` (titular) | Registra avaliação (1–5) somente após `CONCLUIDO` (RN06), atualizando média do instrutor. |
| `GET` | `/api/avaliacoes/minhas` | `CANDIDATO` | Lista avaliações enviadas pelo candidato. |
| `GET` | `/api/agendamentos/:id/mensagens` | Participantes | Lista histórico de mensagens de aula confirmada ou concluída (terceiros recebem `403`). |
| `POST` | `/api/agendamentos/:id/mensagens` | Participantes | Envia nova mensagem vinculada ao agendamento autorizado. |

## 5. Documentos, Denúncias e Administração

| Método | Rota | Perfil | Finalidade |
|---|---|---|---|
| `GET` | `/api/documentos` | `INSTRUTOR` / `ADMIN` | Lista metadados de documentos do instrutor. |
| `POST` | `/api/documentos` | `INSTRUTOR` | Upload multipart (`arquivo` + `tipo`, máx. 5 MB, PDF/PNG/JPG/TXT) em pasta privada. |
| `GET` | `/api/documentos/:id/download` | Dono / `ADMIN` | Download autenticado de documento privado (terceiros recebem `403`). |
| `POST` | `/api/denuncias` | Autenticado | Registra denúncia/ocorrência vinculada opcionalmente a um agendamento próprio. |
| `GET` | `/api/denuncias` | Autenticado | Lista denúncias do próprio autor (ou todas para `ADMIN`). |
| `GET` | `/api/admin/dashboard` | `ADMIN` | Indicadores consolidados, fila de validação, ocorrências e auditoria recente. |
| `GET` | `/api/admin/instrutores` | `ADMIN` | Lista instrutores com documentos e credenciais (`?status=`). |
| `PATCH` | `/api/admin/instrutores/:id/validacao` | `ADMIN` | Aprova, solicita correção ou recusa instrutor com justificativa auditada. |
| `GET` | `/api/admin/usuarios` | `ADMIN` | Consulta usuários cadastrados (`?perfil=`). |
| `GET` | `/api/admin/agendamentos` | `ADMIN` | Consulta geral de agendamentos (`?status=`). |
| `GET` | `/api/admin/pagamentos` | `ADMIN` | Consulta geral de transações demonstrativas (`?status=`). |
| `GET` | `/api/admin/denuncias` | `ADMIN` | Lista ocorrências para análise (`?status=`). |
| `PATCH` | `/api/admin/denuncias/:id` | `ADMIN` | Atualiza status e parecer administrativo da denúncia com registro em auditoria. |
| `GET` | `/api/admin/auditoria` | `ADMIN` | Trilha de auditoria somente leitura (`?entidade=&acao=&limit=`). |
