import { useDispatch, useSelector } from "react-redux";
import { useCallback } from "react";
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

  const joinSession = useCallback(
    (sessionId: string): void => {
      if (!user) return;
      dispatch(joinRequest({ sessionId, username: user.username }));
    },
    [dispatch, user]
  );

  const leave = useCallback((): void => {
    dispatch(leaveSession());
  }, [dispatch]);

  const clearError = useCallback((): void => {
    dispatch(clearCollabError());
  }, [dispatch]);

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
