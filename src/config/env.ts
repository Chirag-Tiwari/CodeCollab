// const env = {
//   API_BASE_URL:
//     (import.meta.env.VITE_API_BASE_URL as string) ||
//     "http://localhost:5000/api",
//   SOCKET_URL:
//     (import.meta.env.VITE_SOCKET_URL as string) || "http://localhost:5000",
//   PISTON_API_URL:
//     (import.meta.env.VITE_PISTON_API_URL as string) ||
//     "https://emkc.org/api/v2/piston",
//   APP_NAME: (import.meta.env.VITE_APP_NAME as string) || "CodeCollab",
//   ENV: (import.meta.env.MODE as string) || "development",
// } as const;

// export default env;

const env = {
  API_BASE_URL:
    (import.meta.env.VITE_API_BASE_URL as string) ||
    "http://localhost:5000/api",
  SOCKET_URL:
    (import.meta.env.VITE_SOCKET_URL as string) || "http://localhost:5000",
  APP_NAME: (import.meta.env.VITE_APP_NAME as string) || "CodeCollab",
  WANDBOX_API_URL:
    (import.meta.env.VITE_WANDBOX_API_URL as string) ||
    "https://wandbox.org/api",
} as const;

export default env;
