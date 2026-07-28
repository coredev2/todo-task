import axiosClient from './axiosClient';
import type { Task, TaskFormData, TaskFilters, PaginatedTasks } from '../types/task.types';

export const fetchTasks = async (filters: TaskFilters): Promise<PaginatedTasks> => {
  const { data } = await axiosClient.get<PaginatedTasks>('/tasks', { params: filters });
  return data;
};

export const createTask = async (payload: TaskFormData): Promise<Task> => {
  const { data } = await axiosClient.post<Task>('/tasks', payload);
  return data;
};

export const updateTask = async (id: string, payload: Partial<TaskFormData>): Promise<Task> => {
  const { data } = await axiosClient.patch<Task>(`/tasks/${id}`, payload);
  return data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await axiosClient.delete(`/tasks/${id}`);
};