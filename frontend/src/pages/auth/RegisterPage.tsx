import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ErrorBanner } from '../../components/Feedback';
import { ShieldIcon } from '../../components/Icons';
import {
  BrandLogo,
  Button,
  Checkbox,
  FormField,
  Input,
  PasswordInput,
  RadioGroup,
  Select,
  Stepper,
  ThemeSwitcher,
} from '../../components/ui';
import { getHomePathForRole, useAuth } from '../../contexts/AuthContext';
import { useToast } from '../../contexts/ToastContext';
import { prefetchRoute } from '../../routes/lazyPages';
import { ApiError } from '../../services/api';

const STEPS = ['Perfil', 'Dados pessoais', 'Detalhes e acesso'];

export function RegisterPage() {
  const { user, loading: authLoading, register } = useAuth();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    if (!authLoading && user) {
      navigate(getHomePathForRole(user.perfil), { replace: true });
    }
  }, [authLoading, user, navigate]);

  const [step, setStep] = useState(0);
  const [perfil, setPerfil] = useState<'CANDIDATO' | 'INSTRUTOR'>('CANDIDATO');
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [municipio, setMunicipio] = useState('Patos');
  const [uf, setUf] = useState('PB');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');

  // Candidato
  const [objetivo, setObjetivo] = useState('PRIMEIRA_HABILITACAO');
  const [categoria, setCategoria] = useState('B');

  // Instrutor
  const [precoHora, setPrecoHora] = useState('80');
  const [regiaoAtuacao, setRegiaoAtuacao] = useState('');
  const [autorizacaoNumero, setAutorizacaoNumero] = useState('');
  const [autorizacaoValidade, setAutorizacaoValidade] = useState('');
  const [bio, setBio] = useState('');

  const [aceitaTermos, setAceitaTermos] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function goToStep(nextStep: number) {
    setError(null);
    if (nextStep === 2 && step === 1) {
      if (nome.trim().length < 3) {
        setError('Informe seu nome completo com pelo menos 3 caracteres.');
        return;
      }
      if (!email.includes('@') || !email.includes('.')) {
        setError('Informe um endereço de e-mail válido.');
        return;
      }
      if (telefone.trim().length < 8) {
        setError('Informe um telefone para contato.');
        return;
      }
      if (municipio.trim().length < 2 || uf.trim().length !== 2) {
        setError('Informe corretamente o município e a UF (2 letras).');
        return;
      }
    }
    setStep(nextStep);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step < 2) {
      goToStep(step + 1);
      return;
    }

    setError(null);
    if (senha.length < 8) {
      setError('A senha deve possuir pelo menos 8 caracteres.');
      return;
    }
    if (senha !== confirmarSenha) {
      setError('A confirmação de senha não confere.');
      return;
    }
    if (!aceitaTermos) {
      setError('É necessário aceitar os termos demonstrativos de uso e privacidade.');
      return;
    }

    setSubmitting(true);
    try {
      const user = await register({
        nome: nome.trim(),
        email: email.trim(),
        telefone: telefone.trim(),
        municipio: municipio.trim(),
        uf: uf.trim().toUpperCase(),
        perfil,
        senha,
        confirmarSenha,
        objetivo: perfil === 'CANDIDATO' ? objetivo : undefined,
        categoria: perfil === 'CANDIDATO' ? categoria : undefined,
        preco_hora: perfil === 'INSTRUTOR' ? Number(precoHora || 80) : undefined,
        regiao_atuacao: perfil === 'INSTRUTOR' ? regiaoAtuacao.trim() : undefined,
        autorizacao_numero: perfil === 'INSTRUTOR' ? autorizacaoNumero.trim() : undefined,
        autorizacao_validade: perfil === 'INSTRUTOR' ? autorizacaoValidade : undefined,
        bio: perfil === 'INSTRUTOR' ? bio.trim() : undefined,
        aceitaTermos,
      });
      pushToast('Cadastro realizado com sucesso!', 'success');
      navigate(getHomePathForRole(user.perfil), { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao concluir cadastro.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-shell ac-reveal" style={{ width: 'min(1040px, 100%)' }}>
        <aside className="auth-brand-aside">
          <div className="stack">
            <Link to="/" aria-label="Voltar para a página inicial" style={{ width: 'fit-content' }}>
              <BrandLogo variant="dark" size="lg" priority />
            </Link>
            <h2 style={{ fontSize: '1.6rem', lineHeight: 1.2, color: '#ffffff' }}>
              Crie sua conta em três etapas guiadas.
            </h2>
            <p style={{ color: '#b5b5be', fontSize: '0.94rem' }}>
              Candidatos acessam a busca e o agendamento imediatamente. Instrutores passam por
              análise documental administrativa (RN01) antes de ficar visíveis.
            </p>
          </div>

          <div className="stack-sm">
            <div className="row" style={{ gap: 10, color: '#ffd447', fontWeight: 600 }}>
              <ShieldIcon />
              <span>Cadastro validado por regras de negócio e proteção de credenciais</span>
            </div>
            <small style={{ color: '#9e9ea8' }}>
              Você pode alternar entre os perfis antes de concluir o envio.
            </small>
          </div>
        </aside>

        <div className="auth-card stack" style={{ width: '100%', maxWidth: '100%' }}>
          <div className="row between">
            <Link to="/" className="btn btn-ghost btn-sm" style={{ paddingInline: 8 }}>
              ← Início
            </Link>
            <ThemeSwitcher mode="compact" />
          </div>

          <div className="auth-mobile-brand">
            <BrandLogo variant="auto" size="md" priority />
          </div>

          <div className="auth-tabs" role="tablist" aria-label="Acesso">
            <Link
              to="/login"
              className="auth-tab"
              onMouseEnter={() => prefetchRoute('/login')}
              onFocus={() => prefetchRoute('/login')}
            >
              Entrar
            </Link>
            <span className="auth-tab active" aria-current="page">
              Criar conta
            </span>
          </div>

          <div className="stack-sm" style={{ gap: 4 }}>
            <h1>Criar conta no AutoConecta</h1>
            <p className="muted">Preencha seus dados passo a passo para começar.</p>
          </div>

          <Stepper steps={STEPS} currentStep={step} />

          <ErrorBanner message={error} />

          <form onSubmit={handleSubmit} className="stack">
            {step === 0 && (
              <div key="step-0" className="stack ac-step-enter">
                <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack-sm">
                  <legend className="form-label" style={{ marginBottom: 4 }}>
                    Escolha seu tipo de conta
                  </legend>
                  <RadioGroup
                    name="perfil"
                    value={perfil}
                    onChange={(val) => setPerfil(val as 'CANDIDATO' | 'INSTRUTOR')}
                    options={[
                      {
                        value: 'CANDIDATO',
                        label: 'Candidato',
                        description: 'Buscar instrutores validados, agendar aulas e acompanhar progresso.',
                      },
                      {
                        value: 'INSTRUTOR',
                        label: 'Instrutor Autônomo',
                        description: 'Oferecer aulas práticas após validação documental (RN01).',
                      },
                    ]}
                  />
                </fieldset>

                {perfil === 'INSTRUTOR' && (
                  <div className="note">
                    RN01: Todo instrutor inicia em situação <strong>PENDENTE</strong> e somente
                    aparece na busca ou recebe agendamentos após aprovação administrativa.
                  </div>
                )}

                <Button type="button" block onClick={() => goToStep(1)}>
                  Próximo: Dados pessoais
                </Button>
              </div>
            )}

            {step === 1 && (
              <div key="step-1" className="stack ac-step-enter">
                <FormField id="reg-nome" label="Nome completo" required>
                  <Input
                    id="reg-nome"
                    name="nome"
                    type="text"
                    required
                    minLength={3}
                    autoComplete="name"
                    placeholder="Ex.: Maria Oliveira"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                  />
                </FormField>

                <div className="grid g2">
                  <FormField id="reg-email" label="E-mail" required>
                    <Input
                      id="reg-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCapitalize="none"
                      placeholder="nome@exemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </FormField>

                  <FormField id="reg-tel" label="Telefone" required>
                    <Input
                      id="reg-tel"
                      name="telefone"
                      type="tel"
                      required
                      autoComplete="tel"
                      placeholder="(83) 99999-0000"
                      value={telefone}
                      onChange={(e) => setTelefone(e.target.value)}
                    />
                  </FormField>
                </div>

                <div className="grid g2">
                  <FormField id="reg-mun" label="Município" required>
                    <Input
                      id="reg-mun"
                      name="municipio"
                      type="text"
                      required
                      value={municipio}
                      onChange={(e) => setMunicipio(e.target.value)}
                    />
                  </FormField>

                  <FormField id="reg-uf" label="UF" required>
                    <Input
                      id="reg-uf"
                      name="uf"
                      type="text"
                      required
                      maxLength={2}
                      value={uf}
                      onChange={(e) => setUf(e.target.value.toUpperCase())}
                    />
                  </FormField>
                </div>

                <div className="row between">
                  <Button type="button" variant="outline" onClick={() => goToStep(0)}>
                    Voltar
                  </Button>
                  <Button type="button" onClick={() => goToStep(2)}>
                    Próximo: Detalhes e senha
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div key="step-2" className="stack ac-step-enter">
                {perfil === 'CANDIDATO' ? (
                  <div className="grid g2">
                    <FormField id="reg-obj" label="Objetivo da aprendizagem">
                      <Select
                        id="reg-obj"
                        name="objetivo"
                        value={objetivo}
                        onChange={(e) => setObjetivo(e.target.value)}
                      >
                        <option value="PRIMEIRA_HABILITACAO">Primeira habilitação</option>
                        <option value="REFORCO_EXAME_PRATICO">Reforço para exame prático</option>
                        <option value="APRIMORAMENTO_RETOMADA">Aprimoramento ou retomada da direção</option>
                      </Select>
                    </FormField>

                    <FormField id="reg-cat" label="Categoria pretendida">
                      <Select
                        id="reg-cat"
                        name="categoria"
                        value={categoria}
                        onChange={(e) => setCategoria(e.target.value)}
                      >
                        <option value="B">Categoria B (Automóvel)</option>
                        <option value="A">Categoria A (Motocicleta)</option>
                        <option value="AB">Categoria AB</option>
                        <option value="C">Categoria C</option>
                        <option value="D">Categoria D</option>
                        <option value="E">Categoria E</option>
                      </Select>
                    </FormField>
                  </div>
                ) : (
                  <div className="stack">
                    <div className="grid g2">
                      <FormField id="reg-preco" label="Preço por hora (R$)">
                        <Input
                          id="reg-preco"
                          type="number"
                          min={20}
                          max={1000}
                          step="1"
                          value={precoHora}
                          onChange={(e) => setPrecoHora(e.target.value)}
                        />
                      </FormField>

                      <FormField id="reg-regiao" label="Região de atuação">
                        <Input
                          id="reg-regiao"
                          type="text"
                          placeholder="Ex.: Centro e bairros próximos"
                          value={regiaoAtuacao}
                          onChange={(e) => setRegiaoAtuacao(e.target.value)}
                        />
                      </FormField>
                    </div>

                    <div className="grid g2">
                      <FormField id="reg-auth-num" label="Autorização profissional (demo)">
                        <Input
                          id="reg-auth-num"
                          type="text"
                          placeholder="Ex.: DEMO-PB-2026-010"
                          value={autorizacaoNumero}
                          onChange={(e) => setAutorizacaoNumero(e.target.value)}
                        />
                      </FormField>

                      <FormField id="reg-auth-val" label="Validade da autorização">
                        <Input
                          id="reg-auth-val"
                          type="date"
                          value={autorizacaoValidade}
                          onChange={(e) => setAutorizacaoValidade(e.target.value)}
                        />
                      </FormField>
                    </div>

                    <FormField id="reg-bio" label="Apresentação profissional">
                      <textarea
                        id="reg-bio"
                        placeholder="Descreva sua experiência e metodologia de ensino..."
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                      />
                    </FormField>
                  </div>
                )}

                <div className="grid g2">
                  <FormField id="reg-senha" label="Senha (mín. 8 caracteres)" required>
                    <PasswordInput
                      id="reg-senha"
                      name="senha"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={senha}
                      onChange={(e) => setSenha(e.target.value)}
                    />
                  </FormField>

                  <FormField id="reg-conf" label="Confirmar senha" required>
                    <PasswordInput
                      id="reg-conf"
                      name="confirmarSenha"
                      required
                      minLength={8}
                      autoComplete="new-password"
                      value={confirmarSenha}
                      onChange={(e) => setConfirmarSenha(e.target.value)}
                    />
                  </FormField>
                </div>

                <Checkbox
                  id="reg-termos"
                  checked={aceitaTermos}
                  onChange={setAceitaTermos}
                  label={
                    <span>
                      Li e concordo com os{' '}
                      <Link to="/termos">Termos de Uso e Aviso de Privacidade</Link> do
                      AutoConecta (UEPB).
                    </span>
                  }
                />

                <div className="row between">
                  <Button type="button" variant="outline" onClick={() => goToStep(1)}>
                    Voltar
                  </Button>
                  <Button type="submit" loading={submitting}>
                    {submitting ? 'Criando conta...' : 'Criar conta'}
                  </Button>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
