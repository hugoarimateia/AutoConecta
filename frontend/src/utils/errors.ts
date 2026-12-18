import { ApiError } from '../services/api';

export type ClassifiedErrorKind = 'network' | 'session' | 'forbidden' | 'conflict' | 'validation' | 'server' | 'unknown';

export interface ClassifiedError {
  kind: ClassifiedErrorKind;
  title: string;
  message: string;
  retryable: boolean;
  requiresLogin?: boolean;
}

export function classifyError(err: unknown, fallbackMessage = 'Ocorreu uma falha inesperada ao comunicar com o servidor.'): ClassifiedError {
  if (err instanceof ApiError) {
    if (err.status === 401) {
      return {
        kind: 'session',
        title: 'Sessão expirada',
        message: err.message || 'Sua sessão não está mais ativa. Entre novamente para continuar.',
        retryable: false,
        requiresLogin: true,
      };
    }
    if (err.status === 403) {
      return {
        kind: 'forbidden',
        title: 'Acesso restrito',
        message: err.message || 'Você não possui permissão para acessar este recurso.',
        retryable: false,
      };
    }
    if (err.status === 409) {
      return {
        kind: 'conflict',
        title: 'Conflito de operação',
        message: err.message || 'Esta operação entra em conflito com o estado atual do registro.',
        retryable: false,
      };
    }
    if (err.status >= 400 && err.status < 500) {
      return {
        kind: 'validation',
        title: 'Dados inválidos',
        message: err.message || fallbackMessage,
        retryable: false,
      };
    }
    return {
      kind: 'server',
      title: 'Indisponibilidade temporária do servidor',
      message: err.message || 'Não foi possível concluir a requisição no servidor. Tente novamente em instantes.',
      retryable: true,
    };
  }

  if (err instanceof TypeError) {
    return {
      kind: 'network',
      title: 'Falha de conexão',
      message: 'Não foi possível alcançar o servidor. Verifique sua conexão e tente novamente.',
      retryable: true,
    };
  }

  if (err instanceof Error && err.name === 'AbortError') {
    return {
      kind: 'unknown',
      title: 'Requisição cancelada',
      message: fallbackMessage,
      retryable: true,
    };
  }

  const msg = err instanceof Error ? err.message : fallbackMessage;
  return {
    kind: 'unknown',
    title: 'Não foi possível carregar',
    message: msg || fallbackMessage,
    retryable: true,
  };
}
