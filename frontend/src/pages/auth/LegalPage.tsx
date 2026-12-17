import React from 'react';
import { Link } from 'react-router-dom';
import { Badge, BrandLogo, Card, ThemeSwitcher } from '../../components/ui';

export function LegalPage() {
  return (
    <div className="auth-page" style={{ alignItems: 'start', paddingBlock: 32 }}>
      <Card elevated className="stack" style={{ width: 'min(780px, 100%)', padding: 'clamp(20px, 4vw, 32px)' }}>
        <div className="row between">
          <Link to="/" aria-label="AutoConecta — Página inicial" style={{ display: 'inline-flex' }}>
            <BrandLogo variant="auto" size="md" />
          </Link>
          <div className="row" style={{ gap: 8 }}>
            <ThemeSwitcher mode="compact" />
            <Link to="/login" className="btn btn-outline btn-sm">
              Voltar ao login
            </Link>
          </div>
        </div>

        <div className="stack-sm">
          <h1>Termos de Uso e Aviso de Privacidade</h1>
          <div className="row">
            <Badge tone="neutral">Protótipo Acadêmico — Universidade Estadual da Paraíba (UEPB)</Badge>
            <Badge tone="accent">Ambiente Demonstrativo</Badge>
          </div>
        </div>

        <div className="note">
          Este sistema é um protótipo acadêmico funcional desenvolvido para demonstração técnica.
          Nenhum pagamento real é processado e nenhuma aprovação interna substitui credenciamento
          oficial junto aos órgãos executivos de trânsito.
        </div>

        <section className="stack-sm">
          <h2>1. Natureza do serviço (RN01 e RN07)</h2>
          <p className="muted">
            O AutoConecta conecta candidatos à aprendizagem prática de direção com instrutores
            cadastrados e validados internamente pela administração da plataforma. Os relatórios de
            aulas e histórico de progresso possuem finalidade estritamente pedagógica e interna, não
            substituindo registros oficiais exigidos pelo DETRAN ou SENATRAN.
          </p>
        </section>

        <section className="stack-sm">
          <h2>2. Pagamentos simulados (RN04)</h2>
          <p className="muted">
            As opções Pix demonstrativo, Cartão demonstrativo e Boleto demonstrativo são
            processadas exclusivamente pelo provedor simulado <code>MockPaymentProvider</code>.
            Não informe dados bancários reais, números de cartão ou senhas financeiras.
          </p>
        </section>

        <section className="stack-sm">
          <h2>3. Privacidade, persistência e controle de acesso (RN05)</h2>
          <p className="muted">
            As senhas são protegidas com hash criptográfico (bcrypt), sessões autenticadas utilizam
            cookies HttpOnly com proteção CSRF e os registros operacionais são persistidos em banco
            relacional PostgreSQL. Documentos profissionais enviados pelos instrutores permanecem em
            armazenamento privado, acessíveis somente ao próprio instrutor e à equipe
            administrativa autorizada.
          </p>
        </section>
      </Card>
    </div>
  );
}
