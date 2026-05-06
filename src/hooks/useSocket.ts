import { getSocket } from "../services/socketService";

const useSocket = () => {
  const socket = getSocket();

  const emit = (event: string, data?: unknown): void => {
    socket?.emit(event, data);
  };

  const isConnected = (): boolean => socket?.connected ?? false;

  return { socket, emit, isConnected };
};

export default useSocket;
