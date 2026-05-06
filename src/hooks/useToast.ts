import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import {
  addToast,
  removeToast,
  clearAllToasts,
} from "../store/toast/toast.slice";
import type { ToastType } from "../utils/constants";
import { TOAST_TYPES } from "../utils/constants";

const useToast = () => {
  const dispatch = useDispatch<AppDispatch>();

  const showToast = (message: string, type: ToastType, duration = 3500) => {
    dispatch(addToast({ message, type, duration }));
  };

  return {
    success: (message: string, duration?: number) =>
      showToast(message, TOAST_TYPES.SUCCESS, duration),
    error: (message: string, duration?: number) =>
      showToast(message, TOAST_TYPES.ERROR, duration),
    info: (message: string, duration?: number) =>
      showToast(message, TOAST_TYPES.INFO, duration),
    warning: (message: string, duration?: number) =>
      showToast(message, TOAST_TYPES.WARNING, duration),
    dismiss: (id: string) => dispatch(removeToast(id)),
    clearAll: () => dispatch(clearAllToasts()),
  };
};

export default useToast;
