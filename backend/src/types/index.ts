import { PerfilUsuario } from '../config/constants';

export interface AuthUser {
  id: number;
  nome: string;
  email: string;
  telefone: string;
  municipio: string;
  uf: string;
  perfil: PerfilUsuario;
  status_conta: 'ATIVO' | 'INATIVO' | 'SUSPENSO';
  candidatoId: number | null;
  instrutorId: number | null;
}

export interface JwtPayload {
  sub: number;
  perfil: PerfilUsuario;
  email: string;
}
