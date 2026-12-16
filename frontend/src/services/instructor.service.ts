import { apiRequest } from './api';
import { Availability, InstructorCard, InstructorDetail, InstructorDocument, Vehicle } from '../types';

export interface SearchInstructorsQuery {
  q?: string;
  municipio?: string;
  uf?: string;
  precoMax?: string;
  notaMin?: string;
  cambio?: string;
  diaSemana?: string;
  ordenar?: string;
  lat?: number;
  lng?: number;
}

export const instructorService = {
  async search(params: SearchInstructorsQuery) {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).trim() !== '') {
        qs.set(k, String(v));
      }
    });
    return apiRequest<{ instrutores: InstructorCard[] }>(`/instrutores?${qs.toString()}`);
  },
  async getPublicProfile(id: number) {
    return apiRequest<{ instrutor: InstructorDetail }>(`/instrutores/${id}`);
  },
  async getSlots(id: number, data: string, duracao = 60) {
    return apiRequest<{
      instrutor_id: number;
      data: string;
      slots: Array<{ hora_inicio: string; hora_fim: string; disponivel: boolean }>;
    }>(`/instrutores/${id}/disponibilidade?data=${encodeURIComponent(data)}&duracao=${duracao}`);
  },
  async updateMyProfessionalProfile(payload: Record<string, unknown>) {
    return apiRequest<{ instrutor: Record<string, unknown> }>('/instrutores/me', {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
  async listVehicles() {
    return apiRequest<{ veiculos: Vehicle[] }>('/veiculos');
  },
  async createVehicle(payload: Record<string, unknown>) {
    return apiRequest<{ veiculo: Vehicle }>('/veiculos', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async updateVehicle(id: number, payload: Record<string, unknown>) {
    return apiRequest<{ veiculo: Vehicle }>(`/veiculos/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
  async deleteVehicle(id: number) {
    return apiRequest<{ message: string }>(`/veiculos/${id}`, { method: 'DELETE' });
  },
  async listAvailabilities() {
    return apiRequest<{ disponibilidades: Availability[] }>('/disponibilidades');
  },
  async createAvailability(payload: Record<string, unknown>) {
    return apiRequest<{ disponibilidade: Availability }>('/disponibilidades', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
  async updateAvailability(id: number, payload: Record<string, unknown>) {
    return apiRequest<{ disponibilidade: Availability }>(`/disponibilidades/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },
  async deleteAvailability(id: number) {
    return apiRequest<{ message: string }>(`/disponibilidades/${id}`, { method: 'DELETE' });
  },
  async listDocuments() {
    return apiRequest<{ documentos: InstructorDocument[] }>('/documentos');
  },
  async uploadDocument(tipo: string, file: File) {
    const fd = new FormData();
    fd.append('tipo', tipo);
    fd.append('arquivo', file);
    return apiRequest<{ documento: InstructorDocument }>('/documentos', {
      method: 'POST',
      body: fd,
    });
  },
};
