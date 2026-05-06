export type SavedCode = {
  id: string;
  user_id?: string;
  title: string;
  language: string;
  code: string;
  created_at?: string;
  updated_at?: string;
  // keep these for backward compat with existing components
  createdAt?: string;
  updatedAt?: string;
};
