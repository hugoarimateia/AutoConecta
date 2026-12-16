# Pendências, Funcionalidades Simuladas e Evoluções Futuras — AutoConecta V1.0

Este documento registra com total transparência os itens que são simulados no MVP, eventuais verificações parciais e evoluções planejadas para versões posteriores.

---

## 1. Funcionalidades simuladas (caráter acadêmico)

1. **Pagamentos demonstrativos (`MockPaymentProvider` — US06, US13, RN04):**
   - Não há integração com gateway bancário real (Pix/Cartão/Boleto reais).
   - A taxa demonstrativa de `10%` (`PLATFORM_FEE_PERCENT=10`) é configurável via `.env`, pois o documento acadêmico original não define percentual oficial.
   - O provedor simulado é bloqueado automaticamente se `DEMO_MODE=false`.
2. **Mapa local demonstrativo (`DemoMap.tsx` — US02):**
   - Renderiza pins aproximados localmente sem depender de Google Maps ou Mapbox API keys.
   - A distância aproximada utiliza coordenadas demonstrativas no banco + API nativa `navigator.geolocation` (com fallback 100% funcional para busca manual).
3. **Documentos e credenciais do seed:**
   - Arquivos `.txt` gerados em `backend/storage/demo/` são puramente fictícios; a aprovação administrativa da plataforma não substitui credenciamento oficial perante DETRAN/SENATRAN.

---

## 2. Itens parciais ou não executados nesta sessão

1. **Execução automatizada no Chrome (Browser E2E visual):**
   - **Motivo:** O subagente de navegador não pôde se conectar ao Chrome local porque o navegador não estava aberto com `chrome://inspect/#remote-debugging` habilitado (`DevToolsActivePort ENOENT`).
   - **Mitigação aplicada:** O build de produção do front-end (`tsc -b && vite build`), o servidor Vite (`http://localhost:5173`), o proxy `/api/health`, a persistência após reinicialização do servidor e todos os 24 cenários integrados de API + banco foram validados com sucesso (`0` falhas). Recomenda-se abrir `http://localhost:5173` diretamente no Chrome/Edge antes da apresentação para conferência visual rápida.
2. **Documento original `AutoConnect - EasyProcess(1).pdf`:**
   - O arquivo PDF não estava presente na pasta do workspace nem em diretórios padrão; foram utilizadas integralmente as extrações oficiais da pasta `AutoConecta_Referencias` (páginas 24, 25 e 26 sem redimensionamento, guia `LEIA_PRIMEIRO.md` e especificações completas do escopo acadêmico).
3. **Teste automatizado isolado de bloqueio de exclusão de veículo com agendamento ativo (`TA09.2`):**
   - A regra está implementada em `backend/src/services/vehicle.service.ts` (`countActiveBookingsForVehicle` retornando `409 Conflict`), porém o teste automatizado validou o CRUD completo de criação e exclusão sem vínculo; recomenda-se adicionar caso automatizado específico de bloqueio `409` na próxima iteração.

---

## 3. Evoluções planejadas para versões futuras (fora do escopo V1.0)

- **Recuperação de senha por e-mail** (SMTP/serviço transacional) e **MFA (autenticação multifator)** para administradores.
- **HTTPS em produção** com reverse proxy (Nginx/Cloudflare) ativando cookies `Secure`.
- **Gateway de pagamento real** implementando a interface `PaymentProvider` em `backend/src/services/payment.provider.ts` com webhooks assinados.
- **Gestão completa de pacotes de aulas** (entidades `pacotes_aulas` e `creditos_candidato`) complementando o fluxo de aulas avulsas.
- **Armazenamento privado em nuvem (S3/GCS)** substituindo o disco local em `backend/storage/`.
- **Notificações push/e-mail** e evolução opcional do chat REST (polling 5s) para WebSockets/SSE.
- **Publicação móvel (PWA / aplicativo híbrido)** aproveitando a base responsiva mobile-first já construída.
