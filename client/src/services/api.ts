export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

const fetchWithTimeout = async (url: string, options: RequestInit, timeoutMs = 20000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return response;
  } catch (err: any) {
    clearTimeout(id);
    if (err.name === 'AbortError') {
      throw new ApiError('Request timed out. This is taking longer than usual.', 408);
    }
    throw new ApiError('Network error. Please check your connection.', 0);
  }
};

const handleResponse = async (res: Response) => {
  let data;
  try {
    data = await res.json();
  } catch (err) {
    throw new ApiError('Invalid JSON response from server', res.status);
  }

  if (!res.ok) {
    throw new ApiError(data.message || data.error || 'Unknown error occurred', res.status);
  }
  return data;
};

export const api = {
  createConversation: async () => {
    const res = await fetchWithTimeout(`${BASE_URL}/api/conversations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    });
    return handleResponse(res);
  },

  getConversation: async (id: string) => {
    const res = await fetchWithTimeout(`${BASE_URL}/api/conversations/${id}`, {
      method: 'GET'
    });
    return handleResponse(res);
  },

  sendMessage: async (id: string, content: string) => {
    const res = await fetchWithTimeout(`${BASE_URL}/api/conversations/${id}/messages`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content })
    });
    return handleResponse(res);
  }
};
