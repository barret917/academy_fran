import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  getUserEmailEnd,
  getUser,
  updateUserData,
} from "@/shared/api/endpoints";
import axiosApi from "@/shared/api/axiosInstance/axiosInstance";
import { AxiosError } from "axios";

interface User {
  id: number | null;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
}

interface UserState {
  updateUser: any;
  user: User;
  accessToken: string | null;
  userEmail: string | null;
  visibleModalLogin: boolean;
  fetchUser: () => Promise<void>;
  getUserEmail: (values: { email: string; password: string }) => Promise<any>;
  logout: () => void;
  setUserEmail: (newEmail: string) => void;
  setVisibleModalLogin: (visible: boolean) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      user: {
        id: null,
        firstName: "",
        lastName: "",
        email: "",
        role: "",
      },
      accessToken: null,
      userEmail: null,
      visibleModalLogin: false,

      setUserEmail: (newEmail: string) => set({ userEmail: newEmail }),

      setVisibleModalLogin: () =>
        set((state) => ({ visibleModalLogin: !state.visibleModalLogin })),

      logout: () => {
        set({
          user: {
            id: null,
            firstName: "",
            lastName: "",
            email: "",
            role: "",
          },
          accessToken: null,
          userEmail: null,
        });
        delete axiosApi.defaults.headers.common["Authorization"];
      },

      getUserEmail: async (values) => {
        try {
          const response = await getUserEmailEnd(values);

          if (!response?.success) {
            throw new Error(response?.message || "Ошибка входа");
          }

          const { accessToken, refreshToken, user } = response;

          if (!accessToken || !user) {
            throw new Error("Неполные данные пользователя");
          }

          set({
            user: {
              id: user.id,
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              role: user.role,
            },
            accessToken:accessToken,
            userEmail: user.email,
          });

          axiosApi.defaults.headers.common[
            "Authorization"
          ] = `Bearer ${accessToken}`;
          localStorage.setItem("refreshToken", refreshToken);

          return response;
        } catch (error) {
          console.error("Login error:", error);
          set({
            user: {
              id: null,
              firstName: "",
              lastName: "",
              email: "",
              role: "",
            },
            accessToken: null,
            userEmail: null,
          });
          const axiosError = error as AxiosError;

          if (axiosError.response) {
            return axiosError.response.data;
          }

          throw error;
        }
      },

      updateUser: async (values: any, token: any) => {
        try {
          const response = await updateUserData(values, token);
          set((state) => ({
            user: {
              ...state.user,
              ...response.user,
            },
          }));
          return true;
        } catch (error) {
          console.log("Не удалось сохранить обновленные данные пользователя");
          return false;
        }
      },
      fetchUser: async () => {
        const token = useUserStore.getState().accessToken;
        if (!token) return;

        try {
          const user = await getUser(token);
          set({
            user: {
              id: user.id,
              firstName: user.firstName,
              lastName: user.lastName,
              email: user.email,
              role: user.role,
            },
          });
        } catch (error) {
          console.error("Fetch user error:", error);
          set({
            user: {
              id: null,
              firstName: "",
              lastName: "",
              email: "",
              role: "",
            },
            accessToken: null,
          });
        }
      },
    }),
    {
      name: "user-storage",
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        userEmail: state.userEmail,
      }),
    }
  )
);
