import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { bookingService } from '../services/booking.service';
import { Booking, MessageItem } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { ApiError } from '../services/api';
import { formatDateTime } from '../utils/format';
import { EmptyState, ErrorBanner, LoadingState } from './Feedback';
import { StatusBadge } from './StatusBadge';

export function BookingChatView() {
  const { user } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialId = Number(searchParams.get('agendamento') || 0);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [selectedId, setSelectedId] = useState<number>(initialId);
  const [messages, setMessages] = useState<MessageItem[]>([]);
  const [text, setText] = useState('');
  const [loadingList, setLoadingList] = useState(true);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadAuthorizedBookings = useCallback(async () => {
    try {
      const res = await bookingService.list();
      const authorized = res.agendamentos.filter(
        (b) => b.status === 'CONFIRMADO' || b.status === 'CONCLUIDO'
      );
      setBookings(authorized);
      if (authorized.length > 0) {
        const found = authorized.find((b) => b.id === initialId);
        const chosen = found ? found.id : authorized[0].id;
        setSelectedId((prev) => (prev && authorized.some((b) => b.id === prev) ? prev : chosen));
      }
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao carregar conversas autorizadas.');
    } finally {
      setLoadingList(false);
    }
  }, [initialId]);

  useEffect(() => {
    loadAuthorizedBookings();
  }, [loadAuthorizedBookings]);

  const loadMessages = useCallback(async (bookingId: number, silent = false) => {
    if (!bookingId) return;
    if (!silent) setLoadingMsgs(true);
    try {
      const res = await bookingService.listMessages(bookingId);
      setMessages(res.mensagens);
      setError(null);
    } catch (err) {
      if (!silent) {
        setError(err instanceof ApiError ? err.message : 'Erro ao carregar mensagens.');
      }
    } finally {
      if (!silent) setLoadingMsgs(false);
    }
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    loadMessages(selectedId, false);
    const timer = window.setInterval(() => {
      if (!document.hidden) {
        loadMessages(selectedId, true);
      }
    }, 5000);
    const onVisibilityChange = () => {
      if (!document.hidden) {
        loadMessages(selectedId, true);
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, [selectedId, loadMessages]);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedId || !text.trim()) return;
    setSending(true);
    setError(null);
    try {
      await bookingService.sendMessage(selectedId, text.trim());
      setText('');
      await loadMessages(selectedId, true);
    } catch (err) {
      setError(err instanceof ApiError ? err.message : 'Erro ao enviar mensagem.');
    } finally {
      setSending(false);
    }
  }

  function handleSelect(id: number) {
    setSelectedId(id);
    setSearchParams({ agendamento: String(id) });
  }

  const activeBooking = bookings.find((b) => b.id === selectedId) || null;

  if (loadingList) return <LoadingState message="Carregando conversas autorizadas..." />;

  if (bookings.length === 0) {
    return (
      <EmptyState
        title="Nenhuma conversa disponível"
        description="O chat é liberado automaticamente quando um agendamento é confirmado ou concluído (US15)."
      />
    );
  }

  return (
    <div className="stack">
      <div className="note">
        US15 / RN05: Comunicação privada vinculada a agendamentos confirmados ou concluídos. O
        histórico permanece consultável após a conclusão, com atualização automática a cada 5s.
      </div>

      <ErrorBanner message={error} />

      <div className="grid" style={{ gridTemplateColumns: 'minmax(240px, 320px) minmax(0, 1fr)' }}>
        <div className="panel stack-sm">
          <h3>Conversas autorizadas</h3>
          {bookings.map((b) => {
            const otherName = user?.perfil === 'CANDIDATO' ? b.instrutor_nome : b.candidato_nome;
            const active = b.id === selectedId;
            return (
              <button
                key={b.id}
                type="button"
                className="panel-compact"
                onClick={() => handleSelect(b.id)}
                style={{
                  textAlign: 'left',
                  cursor: 'pointer',
                  borderColor: active ? 'var(--accent)' : undefined,
                  background: active ? '#25231b' : undefined,
                  color: 'inherit',
                }}
              >
                <div className="row between" style={{ gap: 6 }}>
                  <strong>{otherName}</strong>
                  <StatusBadge status={b.status} />
                </div>
                <small>
                  Aula #{b.id} • {formatDateTime(b.data_hora)}
                </small>
              </button>
            );
          })}
        </div>

        <div className="panel stack">
          {activeBooking && (
            <div className="row between">
              <div>
                <h2>
                  {user?.perfil === 'CANDIDATO'
                    ? activeBooking.instrutor_nome
                    : activeBooking.candidato_nome}
                </h2>
                <small>
                  Aula #{activeBooking.id} • {formatDateTime(activeBooking.data_hora)} •{' '}
                  {activeBooking.ponto_encontro}
                </small>
              </div>
              <StatusBadge status={activeBooking.status} />
            </div>
          )}

          {loadingMsgs ? (
            <LoadingState message="Carregando histórico da conversa..." />
          ) : (
            <div className="chat-box" aria-live="polite">
              {messages.length === 0 ? (
                <p className="muted" style={{ textAlign: 'center', marginBlock: 24 }}>
                  Nenhuma mensagem enviada nesta aula ainda. Inicie a conversa abaixo.
                </p>
              ) : (
                messages.map((m) => {
                  const isMe = m.remetente_id === user?.id;
                  return (
                    <div key={m.id} className={`msg-bubble${isMe ? ' me' : ''}`}>
                      <div style={{ fontSize: 11, fontWeight: 700, marginBottom: 3 }}>
                        {isMe ? 'Você' : m.remetente_nome}
                      </div>
                      <div>{m.conteudo}</div>
                      <small style={{ display: 'block', marginTop: 4, fontSize: 10.5 }}>
                        {formatDateTime(m.data_envio)}
                      </small>
                    </div>
                  );
                })
              )}
            </div>
          )}

          <form onSubmit={handleSend} className="row-nowrap">
            <label htmlFor="chat-input" className="visually-hidden">
              Mensagem
            </label>
            <input
              id="chat-input"
              type="text"
              placeholder="Escreva uma mensagem para combinar detalhes da aula..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.nativeEvent.isComposing) {
                  e.preventDefault();
                }
              }}
              maxLength={1500}
              required
            />
            <button type="submit" className="btn" disabled={sending || !text.trim()}>
              {sending ? 'Enviando...' : 'Enviar'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
