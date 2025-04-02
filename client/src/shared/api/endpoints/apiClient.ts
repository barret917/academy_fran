import axios from "axios";

const BACKEND_LINK = import.meta.env.VITE_API_URL;
export const BASE_API_URL = `${BACKEND_LINK}/api`;

export const axiosApi = axios.create({
  baseURL: BASE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

