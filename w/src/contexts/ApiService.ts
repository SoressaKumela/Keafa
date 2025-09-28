import api from '@/lib/api';
import { Individual, Family } from './DataContext';

// Define a consistent type for the API response for adding a family
// This matches what the backend sends back.
type FamilyPayload = Omit<Family, 'id' | '_id' | 'memberIds'> & {
  memberIds: Omit<Individual, 'id' | '_id'>[];
};

/**
 * =============================================================
 * API Service: The single source of truth for backend communication.
 * =============================================================
 */

// --- Authentication ---

export const loginUserApi = async (username: string, password: string) => {
  const response = await api.post('/auth/login', { username, password });
  return response.data; // The backend returns { token, ...userData }
};

// --- Data Fetching ---

export const fetchIndividualsApi = async (): Promise<Individual[]> => {
  const response = await api.get('/orders/individuals');
  return response.data;
};

export const fetchFamiliesApi = async (): Promise<Family[]> => {
  const response = await api.get('/orders/families');
  return response.data;
};

// --- Data Creation ---

export const addIndividualApi = async (individualData: FormData): Promise<Individual> => {
  const response = await api.post('/orders/individuals', individualData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const addFamilyApi = async (familyData: FamilyPayload): Promise<Family> => {
  const response = await api.post('/orders/families', familyData);
  return response.data;
};

// --- Data Deletion ---

export const deleteIndividualApi = async (id: string): Promise<void> => {
  await api.delete(`/orders/individuals/${id}`);
};

export const deleteFamilyApi = async (id: string): Promise<void> => {
  await api.delete(`/orders/families/${id}`);
};

// --- Data Updating ---

export const updateIndividualApi = async (individual: Individual): Promise<Individual> => {
    const response = await api.put(`/orders/individuals/${individual.id}`, individual);
    return response.data;
};

export const updateFamilyApi = async (family: Family): Promise<Family> => {
    const response = await api.put(`/orders/families/${family.id}`, family);
    return response.data;
};