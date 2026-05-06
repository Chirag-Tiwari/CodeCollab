import api from "./api";
import type {
  LoginPayload,
  RegisterPayload,
  AuthResponse,
} from "../types/auth.types";

export const loginApi = async (
  payload: LoginPayload
): Promise<AuthResponse> => {
  const { data } = await api.post<{
    success: boolean;
    data: AuthResponse;
  }>("/auth/login", payload);
  return data.data;
};

export const registerApi = async (
  payload: RegisterPayload
): Promise<AuthResponse> => {
  const { data } = await api.post<{
    success: boolean;
    data: AuthResponse;
  }>("/auth/register", payload);
  return data.data;
};

export const getMeApi = async (): Promise<AuthResponse["user"]> => {
  const { data } = await api.get<{
    success: boolean;
    data: { user: AuthResponse["user"] };
  }>("/auth/me");
  return data.data.user;
};
