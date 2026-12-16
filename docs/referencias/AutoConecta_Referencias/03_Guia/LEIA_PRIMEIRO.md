# AutoConecta — referências de interface

## Ordem de prioridade
1. Preserve os assets, a logo e a identidade existentes no projeto.
2. Use `01_Originais/` como referência acadêmica: as imagens 01 e 02 foram extraídas sem redimensionamento do PDF AutoConnect - EasyProcess(1).pdf, páginas 24 e 25. A imagem 03 é o diagrama da página 26 e a 04 é o modelo lógico enviado separadamente. A imagem 05 é apenas um recorte da logo visível no mockup, não um arquivo oficial vetorial ou transparente.
3. Use `02_Complementares/` para preencher lacunas visuais, respeitando os requisitos e a estrutura existente. As pranchas são novas propostas, não fazem parte do documento original e não são implementações funcionais.

## Índice
| Arquivo | Conteúdo | Referência de requisitos |
|---|---|---|
| 01_login_e_busca.png | Login e busca mobile | US01, US02, US17 |
| 02_painel_instrutor_e_agenda.png | Dashboard instrutor e disponibilidade | US08–US13 |
| 03_modelo_logico_pdf.png e 04_modelo_logico_anexado.jpeg | 13 entidades do modelo lógico | RN01–RN07 |
| 06_admin_desktop.png | Dashboard, validação, ocorrências e auditoria | US14, US16, US17 |
| 07_financeiro_instrutor_desktop.png | Indicadores e pagamentos | US06, US13 |
| 08_progresso_candidato_desktop.png | Histórico e relatório de aula | US05, US07 |
| 09_jornada_candidato_mobile.png | Perfil, agendamento, chat | US03, US04, US15 |
| 10_pagamento_registro_avaliacao_mobile.png | Pagamento, registro e avaliação | US06, US12, US07 |

## Direção visual proposta
- Base: preto #101113, superfícies #1B1C20, bordas #2D2F35, amarelo #FFCA16, texto #F2F2F4, texto secundário #A5A7AE.
- Verde e vermelho são reservados para situações de sucesso e erro; sempre use rótulos textuais além da cor.
- Use a tipografia já existente; Arial nos mockups é apenas uma aproximação local.
- Desktop: sidebar de aproximadamente 232px, conteúdo com largura flexível, tabelas compactas e cards com cantos moderados.
- Mobile: navegação inferior, telas de uma coluna, botões com área de toque de pelo menos 44px; conteúdo sem rolagem horizontal.
- Reaproveite componentes de botões, formulários, estados, tabelas e cards. Use espaçamento consistente.
- Evite refazer a logo, gradientes excessivos e dependências externas obrigatórias.
- Todos os valores, horários, avaliações, nomes e taxas dos mockups complementares são ilustrativos. Os indicadores reais devem vir do MySQL. A taxa de 5% é apenas um exemplo visual e não é uma regra do documento.
- O login por Google/CPF mostrado no mockup original não é obrigatório para o MVP: preserve o login por e-mail e senha e não deixe opções sem funcionamento como se estivessem prontas.
- Mapa/geolocalização e pagamentos devem indicar claramente o que é demonstrativo. Não simule autorização oficial real.
- As pranchas HTML são referências estáticas, não páginas finais. Use seus estilos e estrutura como inspiração para componentes TypeScript/React reais; não copie dados fixos nem botões inativos para produção.
