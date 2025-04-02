import axios from "axios";
const BACKEND_LINK = import.meta.env.VITE_API_URL;

const axiosApi = axios.create({
  baseURL: `${BACKEND_LINK}/api`,
});

axiosApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      const refreshToken = localStorage.getItem("refreshToken");
      if (refreshToken) {
        try {
          const { data } = await axios.post(`${BACKEND_LINK}/api/refresh`, {
            refreshToken,
          });

          localStorage.setItem("accessToken", data.accessToken);
          localStorage.setItem("refreshToken", data.refreshToken);

          axiosApi.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${data.accessToken}`;
          originalRequest.headers[
            "Authorization"
          ] = `Bearer ${data.accessToken}`;

          return axiosApi(originalRequest);
        } catch (refreshError) {
          console.error("Refresh token expired");
          localStorage.removeItem("accesToken");
          localStorage.removeItem("refreshToken");
        }
      }
    }

    return Promise.reject(error);
  }
);

export default axiosApi;
