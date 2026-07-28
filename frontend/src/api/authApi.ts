import axiosClient from './axiosClient';
import type { AuthResponse, LoginPayload, RegisterPayload } from '../types/auth.types';

export const registerUser = async (payload: RegisterPayload): Promise<AuthResponse> => {
  const { data } = await axiosClient.post<AuthResponse>('/auth/register', payload);
  return data;
};

export const loginUser = async (payload: LoginPayload): Promise<AuthResponse> => {
  const { data } = await axiosClient.post<AuthResponse>('/auth/login', payload);
  return data;
};