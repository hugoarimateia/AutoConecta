import { AuthUser } from '../types';
import * as userRepo from '../repositories/user.repository';
import { Errors } from '../utils/errors';

export async function getMyProfile(userId: number) {
  const profile = await userRepo.findFullProfileByUserId(userId);
  if (!profile) throw Errors.notFound('Perfil não encontrado.');
  return profile;
}

export async function updateMyProfile(
  authUser: AuthUser,
  data: {
    nome?: string;
    telefone?: string;
    municipio?: string;
    uf?: string;
    objetivo?: string;
    categoria?: string;
  }
) {
  await userRepo.updateUserBasic(authUser.id, {
    nome: data.nome,
    telefone: data.telefone,
    municipio: data.municipio,
    uf: data.uf,
  });

  if (authUser.perfil === 'CANDIDATO' && (data.objetivo || data.categoria)) {
    await userRepo.updateCandidateFields(authUser.id, {
      objetivo: data.objetivo,
      categoria: data.categoria,
    });
  }

  return getMyProfile(authUser.id);
}
