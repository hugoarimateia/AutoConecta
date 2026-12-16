import { apiRequest } from './api';
import { UserProfile } from '../types';

export interface RegisterPayload {
  nome: string;
  email: string;
  telefone: string;
  municipio: string;
  uf: string;
  perfil: 'CANDIDATO' | 'INSTRUTOR';
  senha: string;
  confirmarSenha: string;
  objetivo?: string;
  categoria?: string;
  preco_hora?: number;
  regiao_atuacao?: string;
  autorizacao_numero?: string;
  autorizacao_validade?: string;
  bio?: string;
  aceitaTermos: boolean;
}

export const authService = {
  async login(email: string, senha: string) {
    return apiRequest<{ user: UserProfile; csrfToken: string }>('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, senha }),
    });
  },
  async register(payload: RegisterPayload) {
    return apiRequest<{ user: UserProfile; csrfToken: string }>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async logout() {
    return apiRequest<{ message: string }>('/auth/logout', { method: 'POST' });
  },
  async me() {
    return apiRequest<{ user: UserProfile; csrfToken?: string }>('/auth/me');
  },
  async updateMyProfile(payload: Record<string, unknown>) {
    return apiRequest<{ user: UserProfile }>('/usuarios/me', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
};
