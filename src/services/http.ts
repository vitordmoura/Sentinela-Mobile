import axios, { AxiosError, type AxiosInstance } from "axios";

export function createHttp(baseURL: string, timeout = 12000): AxiosInstance {
  const instance = axios.create({ baseURL, timeout });

  instance.interceptors.response.use(
    (r) => r,
    (err: AxiosError) => {
      const status = err.response?.status;
      let message = "Falha de conexão. Verifique sua internet.";
      if (status === 429) message = "Limite de requisições atingido. Tente novamente em alguns minutos.";
      else if (status && status >= 500) message = "Serviço indisponível. Tente novamente.";
      else if (err.code === "ECONNABORTED") message = "Requisição demorou demais. Tente novamente.";
      const e: Error & { status?: number } = new Error(message);
      e.status = status;
      return Promise.reject(e);
    },
  );

  return instance;
}
