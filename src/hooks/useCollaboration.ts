import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store";
import {
  selectIsConnected,
  selectIsJoining,
  selectSessionUsers,
  selectCollabError,
} from "../store/collab/collab.selectors";
import {
  joinRequest,
  leaveSession,
  clearCollabError,
} from "../store/collab/collab.slice";
import useAuth from "./useAuth";

const useCollaboration = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useAuth();

  const isConnected = useSelector(selectIsConnected);
  const isJoining = useSelector(selectIsJoining);
  const users = useSelector(selectSessionUsers);
  const error = useSelector(selectCollabError);

  const joinSession = (sessionId: string): void => {
    if (!user) return;
    dispatch(joinRequest({ sessionId, username: user.username }));
  };

  const leave = (): void => {
    dispatch(leaveSession());
  };

  const clearError = (): void => {
    dispatch(clearCollabError());
  };

  return {
    isConnected,
    isJoining,
    users,
    error,
    joinSession,
    leave,
    clearError,
  };
};

export default useCollaboration;
