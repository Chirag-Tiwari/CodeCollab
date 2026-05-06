import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type CollabUser = {
  id: string;
  username: string;
  color: string;
};

type CollabState = {
  isConnected: boolean;
  isJoining: boolean;
  error: string | null;
  users: CollabUser[];
};

const initialState: CollabState = {
  isConnected: false,
  isJoining: false,
  error: null,
  users: [],
};

const collabSlice = createSlice({
  name: "collab",
  initialState,
  reducers: {
    joinRequest: (
      state,
      _action: PayloadAction<{ sessionId: string; username: string }>
    ) => {
      state.isJoining = true;
      state.error = null;
    },
    joinSuccess: (state) => {
      state.isJoining = false;
    },
    joinFailure: (state, action: PayloadAction<string>) => {
      state.isJoining = false;
      state.isConnected = false;
      state.error = action.payload;
    },
    leaveSession: (state) => {
      state.isConnected = false;
      state.users = [];
      state.error = null;
    },
    setConnected: (state, action: PayloadAction<boolean>) => {
      state.isConnected = action.payload;
    },
    userJoined: (state, action: PayloadAction<CollabUser>) => {
      const exists = state.users.some((u) => u.id === action.payload.id);
      if (!exists) state.users.push(action.payload);
    },
    userLeft: (state, action: PayloadAction<string>) => {
      state.users = state.users.filter((u) => u.id !== action.payload);
    },
    setSessionUsers: (state, action: PayloadAction<CollabUser[]>) => {
      state.users = action.payload;
    },
    clearCollabError: (state) => {
      state.error = null;
    },
  },
});

export const {
  joinRequest,
  joinSuccess,
  joinFailure,
  leaveSession,
  setConnected,
  userJoined,
  userLeft,
  setSessionUsers,
  clearCollabError,
} = collabSlice.actions;

export default collabSlice.reducer;
