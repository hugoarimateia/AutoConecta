# AutoConecta V4.0 — especificações de implementação

## Fonte de verdade
As duas imagens de 01_marca são as referências originais aprovadas. Não são arquivos vetoriais nem fontes licenciadas. Preservar o símbolo de vias e o wordmark; não redesenhar a marca. Derivar assets transparentes e favicon com fidelidade, verificando visualmente a qualidade. Não alegar existência de SVG original. A prancha indica Geometrik Pro para a interface; verificar licença e disponibilidade, sem usar Sora. Preservar a tipografia do wordmark da imagem; se não houver fonte licenciada, utilizar o ativo gráfico e documentar fallback de UI.

## Tokens propostos
| Token | Claro | Escuro |
|---|---|---|
| background | #F6F6F7 | #101012 |
| surface | #FFFFFF | #1C1C1E |
| surface elevated | #F0F0F2 | #252527 |
| text primary | #111113 | #FFFFFF |
| text muted | #595960 | #B5B5BE |
| accent | #FFC400 | #FFC400 |
| on accent | #000000 | #000000 |
| border | #DADADF | #414146 |
| focus | #765500 | #FFC400 |

Valores complementares são propostas, não cores extraídas das imagens. Validar contraste WCAG AA por par e estado; não usar branco sobre amarelo em textos funcionais. Definir estados semânticos de erro, sucesso, aviso e informação com ícones e texto.

## Sistema
Espaçamento base 4 px, escala 4/8/12/16/24/32/48/64; raios 8/12/16/24 conforme função. Ícones de traço consistente. Sombra suave no claro, bordas e camadas no escuro. Transições de 120–220 ms respeitando prefers-reduced-motion. Tema persistido localmente, padrão conforme sistema; sem flash de tema. Sem novos serviços pagos.

## Escopo
1. Design system e AppShell: navegação completa de todos os perfis, drawer acessível, grid tablet, variantes de marca e temas.
2. Landing/login/cadastro: apenas rotas existentes ou superfície pública de apresentação explicitamente compatível; nenhuma promessa comercial ou função inexistente.
3. Candidato: busca, filtros compactos, perfil, agenda, agendamento, chat, avaliações e estados de feedback.
4. Instrutor: dashboard, agenda, disponibilidade, veículos, documentos, aulas e financeiro existentes.
5. Admin: dashboard, tabelas, filtros, aprovações, denúncias e auditoria existentes.
6. QA: 390x844, 768x1024, 1440x900, teclado, contraste, console, rotas, temas, regressão E2E/API e preservação de credenciais.

Não inventar favoritos, notificações, localização, mapas reais, pagamentos ou métricas não suportadas pela API. Coordenadas apenas se realmente retornadas pela API, com identificação de mapa esquemático quando aplicável. Backend, banco e regras RN01–RN07 permanecem intactos no redesign. Alterações em testes, index.html e assets permitidas quando necessárias.

## Segurança e entrega
Validar Cloudflare Access e merge em develop antes de deploy; secrets apenas localmente ou em jobs confiáveis, nunca no frontend. Manter STAGING_DEPLOY_ENABLED=false até validação de proteções GitHub Pro. Produção intocada. Commits separados por escopo, evidências antes/depois, documentação de decisões e rollback. Nenhuma credencial neste ZIP.
