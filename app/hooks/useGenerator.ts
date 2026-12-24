/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, FormEvent } from 'react';
import { ToolKey, tools } from '../config/tools';

type UseGeneratorReturn<T> = [
  {
    response: T | null;
    loading: boolean;
    error: string;
  },
  // Resolves to the result, or null when it failed. `override` replaces a prompt that state has not caught up with.
  (e: FormEvent, override?: string) => Promise<T | null>
];

export const useGenerator = <T>(
  prompt: string, 
  type: ToolKey,
  additionalParams?: Record<string, any>
): UseGeneratorReturn<T> => {
  const [response, setResponse] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: FormEvent, override?: string) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const tool = tools.find(tool => tool.key === type);
      if (!tool) {
        throw new Error('Tool not found');
      }
      const res = await fetch(`/api/${tool.route}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: override ?? prompt,
          ...additionalParams
        }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? 'Failed to generate');
      }

      const data = await res.json();
      setResponse(data);
      return data as T;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
      return null;
    } finally {
      setLoading(false);
    }
  };

  return [
    { response, loading, error },
    handleSubmit
  ];
}; 