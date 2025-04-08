import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import {
  getUserEmailEnd,
  getUser,
  updateUserData,
} from '@/shared/api/endpoints';
import axiosApi from '@/shared/api/axiosInstance/axiosInstance';
import { AxiosError } from 'axios';


const emptyUser = {
  id: null,
  firstName: '',
  lastName: '',
  email: '',
  role: '',
  phone: '',
  birthDate:''
};

interface User {
  id: number | null;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  phone: string;
  birthDate:string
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
      user: emptyUser,
      accessToken: null,
      userEmail: null,
      visibleModalLogin: false,

      setUserEmail: (newEmail: string) => set({ userEmail: newEmail }),

      setVisibleModalLogin: () =>
        set((state) => ({ visibleModalLogin: !state.visibleModalLogin })),

      logout: () => {
        set({
          user: emptyUser,
          accessToken: null,
          userEmail: null,
        });
        delete axiosApi.defaults.headers.common['Authorization'];
        localStorage.removeItem('refreshToken');
      },

      getUserEmail: async (values) => {
        try {
          const response = await getUserEmailEnd(values);

          if (!response?.success) {
            throw new Error(response?.message || 'Ошибка входа');
          }

          const { accessToken, refreshToken, user } = response;

          if (!accessToken || !user) {
            throw new Error('Неполные данные пользователя');
          }

          set({
            user,
            accessToken,
            userEmail: user.email,
          });

          axiosApi.defaults.headers.common[
            'Authorization'
          ] = `Bearer ${accessToken}`;

          localStorage.setItem('refreshToken', refreshToken);
          localStorage.setItem('accessToken', accessToken); 

          return response;
        } catch (error) {
          console.error('Login error:', error);

          set({
            user: emptyUser,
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
          console.log('Не удалось сохранить обновленные данные пользователя');
          return false;
        }
      },

      fetchUser: async () => {
        const token = useUserStore.getState().accessToken;
        if (!token) return;

        try {
          const user = await getUser(token);
          set({ user });
        } catch (error) {
          console.error('Fetch user error:', error);
          set({
            user: emptyUser,
            accessToken: null,
          });
        }
      },
    }),
    {
      name: 'user-storage',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        userEmail: state.userEmail,
      }),
    },
  ),
);
