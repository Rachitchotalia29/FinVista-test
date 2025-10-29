import { useCallback, useEffect, useState } from 'react';
import axios from 'axios';
import apiClient from '../api/client';
import type { Task, TaskPayload } from '../types';

const getErrorMessage = (error: unknown) => {
  if (axios.isAxiosError(error)) {
    return (
      (error.response?.data as { message?: string })?.message ||
      error.message ||
      'Something went wrong.'
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Something went wrong.';
};

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [mutating, setMutating] = useState(false);

  const fetchTasks = useCallback(async () => {
    setLoading(true);

    try {
      const { data } = await apiClient.get<Task[]>('/tasks');
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchTasks();
  }, [fetchTasks]);

  const createTask = useCallback(async (payload: TaskPayload) => {
    setMutating(true);

    try {
      const { data } = await apiClient.post<Task>('/tasks', payload);
      setTasks((prev) => [data, ...prev]);
      setError(null);
      return data;
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw new Error(message);
    } finally {
      setMutating(false);
    }
  }, []);

  const updateTask = useCallback(async (id: string, updates: Partial<Task>) => {
    setMutating(true);

    try {
      const { data } = await apiClient.put<Task>(`/tasks/${id}`, updates);
      setTasks((prev) => prev.map((task) => (task._id === id ? data : task)));
      setError(null);
      return data;
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw new Error(message);
    } finally {
      setMutating(false);
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    setMutating(true);

    try {
      await apiClient.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((task) => task._id !== id));
      setError(null);
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      throw new Error(message);
    } finally {
      setMutating(false);
    }
  }, []);

  return {
    tasks,
    loading,
    error,
    mutating,
    createTask,
    updateTask,
    deleteTask,
    refresh: fetchTasks,
  };
};
