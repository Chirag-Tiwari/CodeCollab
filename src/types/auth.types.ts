export type UserRole = "user" | "admin";

export type User = {
  id: string;
  username: string;
  email: string;
  role: UserRole;
  createdAt?: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  username: string;
  email: string;
  password: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};
