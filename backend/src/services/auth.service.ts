import { withTransaction } from '../config/database';
import { hashPassword, verifyPassword } from '../utils/password';
import * as userRepo from '../repositories/user.repository';
import { logAudit } from './audit.service';
import { Errors } from '../utils/errors';
import { signAuthToken } from '../utils/jwt';

export interface RegisterInput {
  nome: string;
  email: string;
  telefone: string;
  municipio: string;
  uf: string;
  perfil: 'CANDIDATO' | 'INSTRUTOR';
  senha: string;
  objetivo?: string;
  categoria?: string;
  preco_hora?: number;
  regiao_atuacao?: string;
  autorizacao_numero?: string;
  autorizacao_validade?: string;
  bio?: string;
}

export async function registerUser(input: RegisterInput, ipOrigem?: string) {
  const existing = await userRepo.findUserByEmailWithPassword(input.email);
  if (existing) {
    throw Errors.conflict('Este e-mail já está cadastrado na plataforma.');
  }

  const senhaHash = await hashPassword(input.senha);

  const createdUserId = await withTransaction(async (conn) => {
    const userId = await userRepo.createUser(conn, {
      nome: input.nome,
      email: input.email,
      senhaHash,
      telefone: input.telefone,
      municipio: input.municipio,
      uf: input.uf,
      perfil: input.perfil,
    });

    if (input.perfil === 'CANDIDATO') {
      await userRepo.createCandidateProfile(
        conn,
        userId,
        input.objetivo || 'PRIMEIRA_HABILITACAO',
        input.categoria || 'B'
      );
    } else {
      // Todo instrutor recém-cadastrado inicia com status PENDENTE (RN01)
      await userRepo.createInstructorProfile(conn, userId, {
        precoHora: input.preco_hora ?? 80,
        regiaoAtuacao: input.regiao_atuacao || `${input.municipio} - ${input.uf}`,
        bio: input.bio || null,
        autorizacaoNumero: input.autorizacao_numero || null,
        autorizacaoValidade: input.autorizacao_validade || null,
      });
    }

    await logAudit(
      {
        responsavelId: userId,
        entidade: 'USUARIO',
        entidadeId: userId,
        acao: input.perfil === 'INSTRUTOR' ? 'CADASTRO_INSTRUTOR_PENDENTE' : 'CADASTRO_CANDIDATO',
        detalhes: `Novo cadastro de ${input.perfil} em ${input.municipio}/${input.uf}.`,
        ipOrigem,
      },
      conn
    );

    return userId;
  });

  const profile = await userRepo.findFullProfileByUserId(createdUserId);
  if (!profile) {
    throw Errors.notFound('Erro ao carregar perfil recém-criado.');
  }

  const token = signAuthToken({
    sub: Number(profile.id),
    perfil: profile.perfil,
    email: profile.email,
  });

  return { user: profile, token };
}

export async function loginUser(email: string, senha: string) {
  const userRow = await userRepo.findUserByEmailWithPassword(email);
  if (!userRow) {
    throw Errors.unauthorized('E-mail ou senha inválidos.');
  }

  const passwordValid = await verifyPassword(senha, userRow.senha_hash);
  if (!passwordValid) {
    throw Errors.unauthorized('E-mail ou senha inválidos.');
  }

  if (userRow.status_conta !== 'ATIVO') {
    throw Errors.forbidden('Sua conta encontra-se inativa ou suspensa.');
  }

  const profile = await userRepo.findFullProfileByUserId(userRow.id);
  if (!profile) {
    throw Errors.notFound('Usuário não encontrado.');
  }

  const token = signAuthToken({
    sub: userRow.id,
    perfil: userRow.perfil,
    email: userRow.email,
  });

  return { user: profile, token };
}

export async function getAuthenticatedProfile(userId: number) {
  const profile = await userRepo.findFullProfileByUserId(userId);
  if (!profile) {
    throw Errors.notFound('Usuário não encontrado.');
  }
  return profile;
}
