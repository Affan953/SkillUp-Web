import api from '@/src/lib/axios';
import { API_ENDPOINTS } from './api';
import {
  RegisterDto,
  LoginDto,
  LoginResponse,
  User,
} from '@/src/types/user';
import { setToken, setUser } from '@/src/lib/auth';

export async function register(dto: RegisterDto): Promise<{ message: string }> {
  const { data } = await api.post<{ message: string }>(
    API_ENDPOINTS.auth.register,
    dto,
  );
  return data;
}

export async function login(dto: LoginDto): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>(
    API_ENDPOINTS.auth.login,
    dto,
  );
  setToken(data.access_token);
  setUser(data.user);
  return data;
}

export async function getProfile(): Promise<User> {
  const { data } = await api.get<User>(API_ENDPOINTS.auth.me);
  return data;
}
