import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRightIcon,
  CalendarIcon,
  ChatIcon,
  DocumentIcon,
  MapPinIcon,
  ShieldIcon,
  StarIcon,
} from '../../components/Icons';
import { Badge, BrandLogo, Card, ThemeSwitcher } from '../../components/ui';
import { prefetchRoute } from '../../routes/lazyPages';

export function LandingPage() {
  return (
    <div className="landing-page">
      <a href="#landing-main" className="skip-link">
        Pular para o conteúdo principal
      </a>

      <header className="landing-nav">
        <div className="landing-inner row between" style={{ minHeight: 68, gap: 10 }}>
          <Link to="/" aria-label="AutoConecta — Página inicial" style={{ display: 'inline-flex' }}>
            <BrandLogo variant="auto" size="md" priority />
          </Link>

          <nav aria-label="Acesso à plataforma" className="row" style={{ gap: 8 }}>
            <ThemeSwitcher mode="compact" />
            <Link
              to="/login"
              className="btn btn-outline btn-sm"
              onMouseEnter={() => prefetchRoute('/login')}
              onFocus={() => prefetchRoute('/login')}
            >
              Entrar
            </Link>
            <Link
              to="/cadastro"
              className="btn btn-sm"
              onMouseEnter={() => prefetchRoute('/cadastro')}
              onFocus={() => prefetchRoute('/cadastro')}
            >
              Criar conta
            </Link>
          </nav>
        </div>
      </header>

      <main id="landing-main" className="landing-inner stack-lg" style={{ paddingBlock: 'clamp(28px, 5vw, 56px)' }}>
        <section className="grid g-asym" style={{ alignItems: 'center', gap: 'var(--space-6)' }}>
          <div className="stack ac-reveal">
            <Badge tone="accent">Plataforma de Formação Prática · UEPB</Badge>
            <h1 style={{ fontSize: 'var(--text-display)', lineHeight: 1.1 }}>
              Conecte-se ao instrutor ideal para dirigir com segurança e autonomia.
            </h1>
            <p className="muted" style={{ fontSize: '1.03rem', maxWidth: '56ch' }}>
              Aproxime candidatos à habilitação e condutores em aperfeiçoamento de instrutores
              autônomos validados, com busca por região, agenda sem conflitos e registro aula a
              aula.
            </p>
            <div className="row" style={{ paddingTop: 4 }}>
              <Link
                to="/cadastro"
                className="btn"
                onMouseEnter={() => prefetchRoute('/cadastro')}
                onFocus={() => prefetchRoute('/cadastro')}
              >
                <span>Começar agora</span>
                <ArrowRightIcon />
              </Link>
              <Link
                to="/login"
                className="btn btn-outline"
                onMouseEnter={() => prefetchRoute('/login')}
                onFocus={() => prefetchRoute('/login')}
              >
                Já tenho cadastro
              </Link>
            </div>
            <div className="row" style={{ gap: 16, paddingTop: 4 }}>
              <small>✓ Instrutores verificados (RN01)</small>
              <small>✓ Bloqueio anticonflito de horários (RN02)</small>
              <small>✓ Pagamento demonstrativo (RN04)</small>
            </div>
          </div>

          <Card elevated className="stack ac-reveal ac-stagger-1" style={{ padding: 'var(--space-6)' }}>
            <div className="row between">
              <div className="eyebrow">Arquitetura da jornada</div>
              <Badge tone="info">3 perfis integrados</Badge>
            </div>

            <div className="stack-sm">
              <Card className="row" style={{ alignItems: 'flex-start' }}>
                <span className="yellow" aria-hidden="true">
                  <MapPinIcon />
                </span>
                <div>
                  <strong>Busca e filtro transparente</strong>
                  <p className="muted" style={{ fontSize: '0.88rem' }}>
                    Compare município, categoria, preço/hora, tipo de veículo e avaliações reais.
                  </p>
                </div>
              </Card>

              <Card className="row" style={{ alignItems: 'flex-start' }}>
                <span className="yellow" aria-hidden="true">
                  <ShieldIcon />
                </span>
                <div>
                  <strong>Validação documental prévia</strong>
                  <p className="muted" style={{ fontSize: '0.88rem' }}>
                    Apenas instrutores aprovados pela equipe administrativa ficam visíveis para
                    agendamento.
                  </p>
                </div>
              </Card>

              <Card className="row" style={{ alignItems: 'flex-start' }}>
                <span className="yellow" aria-hidden="true">
                  <DocumentIcon />
                </span>
                <div>
                  <strong>Progresso técnico registrado</strong>
                  <p className="muted" style={{ fontSize: '0.88rem' }}>
                    Acompanhe evolução em baliza, percurso urbano, rodovia e observações de aula.
                  </p>
                </div>
              </Card>
            </div>
          </Card>
        </section>

        <section className="stack">
          <div className="stack-sm">
            <div className="eyebrow">Fluxo estruturado</div>
            <h2>Como o AutoConecta organiza sua prática</h2>
          </div>

          <div className="grid g3">
            <Card interactive className="stack-sm">
              <Badge tone="warning">01 · Busca e escolha</Badge>
              <h3>Encontre um instrutor validado</h3>
              <p className="muted" style={{ fontSize: '0.9rem' }}>
                Filtre por categoria (A, B, AB, C, D ou E), cidade, faixa de valor e disponibilidade
                em poucos toques.
              </p>
            </Card>

            <Card interactive className="stack-sm">
              <Badge tone="info">02 · Agendamento seguro</Badge>
              <h3>Reserve data, veículo e serviço</h3>
              <p className="muted" style={{ fontSize: '0.9rem' }}>
                O sistema bloqueia sobreposições de horário automaticamente e permite propor
                reagendamento quando necessário.
              </p>
            </Card>

            <Card interactive className="stack-sm">
              <Badge tone="success">03 · Evolução contínua</Badge>
              <h3>Registre aulas e avaliações</h3>
              <p className="muted" style={{ fontSize: '0.9rem' }}>
                Instrutor e candidato acompanham notas, mensagens do agendamento e histórico completo
                de desempenho.
              </p>
            </Card>
          </div>
        </section>

        <section className="grid g3">
          <Card className="stack-sm">
            <div className="row" style={{ gap: 8 }}>
              <CalendarIcon className="ico yellow" />
              <h3>Para Candidatos</h3>
            </div>
            <p className="muted" style={{ fontSize: '0.9rem' }}>
              Primeira habilitação, reforço para exame prático ou retomada de direção com autonomia
              total para escolher o profissional.
            </p>
          </Card>

          <Card className="stack-sm">
            <div className="row" style={{ gap: 8 }}>
              <StarIcon className="ico yellow" />
              <h3>Para Instrutores</h3>
            </div>
            <p className="muted" style={{ fontSize: '0.9rem' }}>
              Gerencie veículos, janelas semanais, solicitações de alunos, registros pedagógicos e
              recebimentos simulados em um único painel.
            </p>
          </Card>

          <Card className="stack-sm">
            <div className="row" style={{ gap: 8 }}>
              <ChatIcon className="ico yellow" />
              <h3>Governança e Suporte</h3>
            </div>
            <p className="muted" style={{ fontSize: '0.9rem' }}>
              Acesso privado a credenciais, trilha de auditoria administrativa e canal estruturado de
              mediação de denúncias.
            </p>
          </Card>
        </section>

        <footer className="foot row between ac-defer-section">
          <div className="row" style={{ gap: 10 }}>
            <BrandLogo variant="symbol" size="sm" alt="Símbolo AutoConecta" loading="lazy" />
            <span>AutoConecta · Protótipo Acadêmico UEPB · Ambiente de Demonstração</span>
          </div>
          <div className="row" style={{ gap: 14 }}>
            <Link to="/termos">Termos de Uso e Privacidade</Link>
            <Link to="/login">Entrar</Link>
            <Link to="/cadastro">Cadastro</Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
