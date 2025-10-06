import axios from 'axios';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// (opcional) desestructurar respuesta .data siempre
api.interceptors.response.use(
  (res) => res,
  (err) => {
    // Podés loguear/mostrar toast acá
    return Promise.reject(err);
  }
);
