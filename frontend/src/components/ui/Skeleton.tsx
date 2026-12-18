import React from 'react';

export function Skeleton({
  width = '100%',
  height = 16,
  shape = 'rect',
  className = '',
}: {
  width?: string | number;
  height?: number;
  shape?: 'rect' | 'pill' | 'circle';
  className?: string;
}) {
  const shapeClass = shape === 'rect' ? '' : shape;
  return (
    <div
      className={`ac-skeleton ${shapeClass} ${className}`.trim()}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

function SkeletonRegion({
  statusText,
  children,
}: {
  statusText: string;
  children: React.ReactNode;
}) {
  return (
    <div className="ac-skeleton-group stack" data-skeleton-root="true">
      <p className="visually-hidden" role="status" aria-live="polite">
        {statusText}
      </p>
      <div className="stack" aria-busy="true" aria-hidden="true">
        {children}
      </div>
    </div>
  );
}

export function CardSkeleton({
  rows = 3,
  statusText = 'Carregando conteúdo...',
}: {
  rows?: number;
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="grid g3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="ac-card stack-sm">
            <Skeleton width="42%" height={12} />
            <Skeleton width="68%" height={24} />
            <Skeleton width="90%" height={14} />
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function TableSkeleton({
  rows = 5,
  columns = 4,
  statusText = 'Carregando registros da tabela...',
}: {
  rows?: number;
  columns?: number;
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="ac-card stack">
        <div className="row between">
          <Skeleton width="34%" height={18} />
          <Skeleton width={160} height={36} />
        </div>
        <Skeleton width="100%" height={42} />
        <div className="stack-sm">
          {Array.from({ length: rows }).map((_, r) => (
            <div
              key={r}
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                gap: 12,
                paddingBlock: 8,
                borderBottom: r < rows - 1 ? '1px solid var(--border-subtle)' : undefined,
              }}
            >
              {Array.from({ length: columns }).map((__, c) => (
                <Skeleton key={c} width={c === 0 ? '85%' : '70%'} height={16} />
              ))}
            </div>
          ))}
        </div>
        <div className="row between">
          <Skeleton width={140} height={14} />
          <Skeleton width={160} height={32} />
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function DashboardSkeleton({
  variant = 'candidato',
  statusText = 'Carregando indicadores do painel...',
}: {
  variant?: 'candidato' | 'instrutor' | 'admin';
  statusText?: string;
}) {
  const kpiCount = variant === 'candidato' ? 3 : 4;
  return (
    <SkeletonRegion statusText={statusText}>
      {variant !== 'admin' && (
        <div className="ac-card elevated stack">
          <div className="row between">
            <div className="stack-sm" style={{ flex: 1 }}>
              <Skeleton width={130} height={12} />
              <Skeleton width="45%" height={28} />
              <Skeleton width="60%" height={14} />
            </div>
            <Skeleton width={148} height={38} />
          </div>
          {variant === 'candidato' && <Skeleton width="100%" height={44} />}
        </div>
      )}

      <div className={`grid ${kpiCount === 3 ? 'g3' : 'g4'}`}>
        {Array.from({ length: kpiCount }).map((_, i) => (
          <div key={i} className="ac-card stack-sm">
            <Skeleton width="55%" height={12} />
            <Skeleton width="45%" height={28} />
            <Skeleton width="78%" height={12} />
          </div>
        ))}
      </div>

      {variant === 'candidato' ? (
        <>
          <div className="ac-card stack-sm">
            <Skeleton width={150} height={12} />
            <div className="row between">
              <Skeleton width="52%" height={20} />
              <Skeleton width={180} height={36} />
            </div>
          </div>
          <InstructorCardsSkeleton count={4} inline />
        </>
      ) : (
        <div className="grid g-asym">
          <div className="ac-card stack-sm">
            <Skeleton width="48%" height={18} />
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} width="100%" height={48} />
            ))}
          </div>
          <div className="ac-card stack-sm">
            <Skeleton width="52%" height={18} />
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} width="100%" height={60} />
            ))}
          </div>
        </div>
      )}
    </SkeletonRegion>
  );
}

export function InstructorCardsSkeleton({
  count = 4,
  statusText = 'Carregando instrutores disponíveis...',
  inline = false,
}: {
  count?: number;
  statusText?: string;
  inline?: boolean;
}) {
  const grid = (
    <div className="grid g2">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="ac-card stack-sm">
          <div className="row between" style={{ alignItems: 'flex-start' }}>
            <div className="row" style={{ flex: 1 }}>
              <Skeleton width={40} height={40} shape="circle" />
              <div className="stack-sm" style={{ flex: 1 }}>
                <Skeleton width="58%" height={16} />
                <Skeleton width="42%" height={12} />
                <Skeleton width="72%" height={12} />
              </div>
            </div>
            <Skeleton width={82} height={24} />
          </div>
          <Skeleton width="95%" height={14} />
          <Skeleton width="74%" height={14} />
          <div className="row">
            <Skeleton width={96} height={24} shape="pill" />
            <Skeleton width={110} height={24} shape="pill" />
          </div>
          <div className="row">
            <Skeleton width={104} height={36} />
            <Skeleton width={120} height={36} />
          </div>
        </div>
      ))}
    </div>
  );

  if (inline) return grid;
  return <SkeletonRegion statusText={statusText}>{grid}</SkeletonRegion>;
}

export function InstructorProfileSkeleton({
  statusText = 'Carregando perfil do instrutor...',
}: {
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="ac-card elevated row between">
        <div className="row" style={{ flex: 1 }}>
          <Skeleton width={52} height={52} shape="circle" />
          <div className="stack-sm" style={{ flex: 1 }}>
            <Skeleton width="42%" height={24} />
            <Skeleton width="58%" height={14} />
          </div>
        </div>
        <Skeleton width={140} height={40} />
      </div>
      <div className="grid g2">
        <div className="ac-card stack-sm">
          <Skeleton width="45%" height={18} />
          <Skeleton width="100%" height={42} />
          <Skeleton width="86%" height={42} />
        </div>
        <div className="ac-card stack-sm">
          <Skeleton width="45%" height={18} />
          <Skeleton width="100%" height={42} />
          <Skeleton width="78%" height={42} />
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function BookingListSkeleton({
  count = 3,
  statusText = 'Carregando agendamentos...',
}: {
  count?: number;
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="ac-card stack-sm">
          <div className="row between">
            <div className="stack-sm" style={{ flex: 1 }}>
              <Skeleton width="48%" height={18} />
              <Skeleton width="66%" height={13} />
            </div>
            <Skeleton width={112} height={26} shape="pill" />
          </div>
          <div className="row">
            <Skeleton width={116} height={36} />
            <Skeleton width={132} height={36} />
          </div>
        </div>
      ))}
    </SkeletonRegion>
  );
}

export function AvailabilitySkeleton({
  statusText = 'Carregando horários semanais...',
}: {
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="ac-card stack">
        <Skeleton width="38%" height={20} />
        <div className="grid g4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} width="100%" height={44} />
          ))}
        </div>
      </div>
      <div className="grid g2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="ac-card row between">
            <Skeleton width="52%" height={18} />
            <Skeleton width={88} height={34} />
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function FinanceSkeleton({
  statusText = 'Carregando resumo financeiro...',
}: {
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="grid g3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="ac-card stack-sm">
            <Skeleton width="48%" height={12} />
            <Skeleton width="58%" height={28} />
            <Skeleton width="72%" height={12} />
          </div>
        ))}
      </div>
      <TableSkeleton rows={4} columns={4} statusText={statusText} />
    </SkeletonRegion>
  );
}

export function ChatSkeleton({
  statusText = 'Carregando conversas...',
}: {
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="grid g-asym">
        <div className="ac-card stack-sm">
          <Skeleton width="54%" height={16} />
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} width="100%" height={54} />
          ))}
        </div>
        <div className="ac-card stack">
          <Skeleton width="42%" height={18} />
          <div className="stack-sm">
            <Skeleton width="64%" height={48} />
            <Skeleton width="58%" height={48} />
            <Skeleton width="70%" height={48} />
          </div>
          <Skeleton width="100%" height={44} />
        </div>
      </div>
    </SkeletonRegion>
  );
}

export function DocumentsSkeleton({
  statusText = 'Carregando documentos...',
}: {
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="ac-card stack">
        <Skeleton width="45%" height={20} />
        <Skeleton width="100%" height={44} />
        <Skeleton width={172} height={42} />
      </div>
      <div className="ac-card stack-sm">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="row between" style={{ paddingBlock: 6 }}>
            <Skeleton width="56%" height={18} />
            <Skeleton width={112} height={34} />
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function ReviewsSkeleton({
  statusText = 'Carregando avaliações...',
}: {
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="grid g2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="ac-card stack-sm">
            <div className="row between">
              <Skeleton width="48%" height={16} />
              <Skeleton width={68} height={22} shape="pill" />
            </div>
            <Skeleton width="90%" height={14} />
            <Skeleton width="66%" height={14} />
          </div>
        ))}
      </div>
    </SkeletonRegion>
  );
}

export function ProgressSkeleton({
  statusText = 'Carregando progresso pedagógico...',
}: {
  statusText?: string;
}) {
  return (
    <SkeletonRegion statusText={statusText}>
      <div className="grid g3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="ac-card stack-sm">
            <Skeleton width="55%" height={14} />
            <Skeleton width="100%" height={10} shape="pill" />
            <Skeleton width="38%" height={12} />
          </div>
        ))}
      </div>
      <BookingListSkeleton count={3} statusText={statusText} />
    </SkeletonRegion>
  );
}

export function RouteSuspenseFallback({ pathname }: { pathname: string }) {
  if (pathname === '/candidato') return <DashboardSkeleton variant="candidato" />;
  if (pathname === '/candidato/buscar') return <InstructorCardsSkeleton count={4} />;
  if (pathname.startsWith('/candidato/instrutores/')) return <InstructorProfileSkeleton />;
  if (pathname === '/candidato/progresso') return <ProgressSkeleton />;
  if (pathname === '/candidato/avaliacoes') return <ReviewsSkeleton />;
  if (pathname === '/candidato/pagamentos') return <FinanceSkeleton />;
  if (pathname.includes('/mensagens')) return <ChatSkeleton />;
  if (pathname === '/instrutor') return <DashboardSkeleton variant="instrutor" />;
  if (pathname === '/instrutor/disponibilidade') return <AvailabilitySkeleton />;
  if (pathname === '/instrutor/credenciais') return <DocumentsSkeleton />;
  if (pathname === '/instrutor/financeiro') return <FinanceSkeleton />;
  if (pathname === '/admin') return <DashboardSkeleton variant="admin" />;
  if (pathname === '/admin/auditoria') {
    return <TableSkeleton rows={6} columns={5} statusText="Carregando trilha de auditoria..." />;
  }
  if (pathname === '/admin/validacao') {
    return <BookingListSkeleton count={3} statusText="Carregando cadastros profissionais..." />;
  }
  if (pathname === '/admin/denuncias') {
    return <BookingListSkeleton count={3} statusText="Carregando denúncias..." />;
  }
  if (pathname.startsWith('/admin/')) {
    return <TableSkeleton rows={5} columns={4} />;
  }
  return <BookingListSkeleton count={3} />;
}
