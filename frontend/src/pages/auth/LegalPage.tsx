import React from 'react';
import { Link } from 'react-router-dom';
import logoAutoConecta from '../../assets/logo-autoconecta.png';

export function LegalPage() {
  return (
    <div className="auth-page" style={{ alignItems: 'start', paddingBlock: 32 }}>
      <div className="panel stack" style={{ width: 'min(760px, 100%)' }}>
        <div className="row between">
          <img src={logoAutoConecta} alt="AutoConecta" className="brand-img" />
          <Link to="/login" className="btn btn-outline btn-sm">
            Voltar ao login
          </Link>
        </div>

        <h1>Termos de Uso e Aviso de Privacidade (Demonstrativo)</h1>
        <span className="chip gray" style={{ width: 'fit-content' }}>
          Protótipo Acadêmico V1.0 — Universidade Estadual da Paraíba (UEPB)
        </span>

        <div className="note">
          Este sistema é um protótipo funcional acadêmico desenvolvido para demonstração local.
          Nenhum pagamento real é processado e nenhuma aprovação substitui credenciamento oficial
          junto aos órgãos de trânsito.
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
            Nesta versão V1.0, as opções Pix demonstrativo, Cartão demonstrativo e Boleto
            demonstrativo são processadas exclusivamente pelo provedor local{' '}
            <code>MockPaymentProvider</code>. Não informe dados bancários reais, números de cartão
            ou senhas financeiras.
          </p>
        </section>

        <section className="stack-sm">
          <h2>3. Privacidade e controle de acesso (RN05)</h2>
          <p className="muted">
            As senhas são armazenadas com hash criptográfico (bcryptjs), sessões utilizam cookies
            HttpOnly e os documentos profissionais enviados pelos instrutores permanecem em
            armazenamento local privado, acessíveis somente ao próprio instrutor e à equipe
            administrativa autorizada.
          </p>
        </section>
      </div>
    </div>
  );
}
