import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store";
import {
  selectUser,
  selectToken,
  selectIsLoading,
  selectAuthError,
  selectIsLoggedIn,
} from "../store/auth/auth.selectors";
import {
  loginRequest,
  registerRequest,
  logout,
  clearAuthError,
} from "../store/auth/auth.slice";
import type { LoginPayload, RegisterPayload } from "../types/auth.types";

const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();

  const user = useSelector(selectUser);
  const token = useSelector(selectToken);
  const isLoading = useSelector(selectIsLoading);
  const error = useSelector(selectAuthError);
  const isLoggedIn = useSelector(selectIsLoggedIn);

  const login = (payload: LoginPayload): void => {
    dispatch(loginRequest(payload));
  };

  const register = (payload: RegisterPayload): void => {
    dispatch(registerRequest(payload));
  };

  const logoutUser = (): void => {
    dispatch(logout());
  };

  const clearError = (): void => {
    dispatch(clearAuthError());
  };

  return {
    user,
    token,
    isLoading,
    error,
    isLoggedIn,
    login,
    register,
    logout: logoutUser,
    clearError,
  };
};

export default useAuth;
