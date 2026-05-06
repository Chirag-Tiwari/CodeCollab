import api from "./api";
import env from "../config/env";
import { getLanguageById } from "../utils/languageConfig";
import type { ExecutionResult } from "../store/editor/editor.slice";
import type { SavedCode } from "../types/code.types";

type RunPayload = { code: string; language: string };
type SavePayload = { title: string; language: string; code: string };

type WandboxResponse = {
  status: string;
  program_output: string;
  program_error: string;
  compiler_error: string;
  compiler_message: string;
  signal: string;
};

// ── Execute code via Wandbox ──
export const executeCode = async ({
  code,
  language,
}: RunPayload): Promise<ExecutionResult> => {
  const lang = getLanguageById(language);

  const res = await fetch(`${env.WANDBOX_API_URL}/compile.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      compiler: lang.wandboxCompiler,
      code,
    }),
  });

  if (!res.ok) {
    throw new Error(`Execution failed: ${res.status}`);
  }

  const data: WandboxResponse = await res.json();

  const isError =
    data.status !== "0" ||
    Boolean(data.compiler_error) ||
    Boolean(data.program_error);

  const error =
    data.compiler_error ||
    data.program_error ||
    (data.status !== "0" ? `Exited with status ${data.status}` : "");

  return {
    output: data.program_output || "",
    error,
    isError,
    language,
    runAt: new Date().toISOString(),
  };
};

// ── Saved code APIs ──
export const getCodesApi = async (): Promise<SavedCode[]> => {
  const { data } = await api.get<{
    success: boolean;
    data: { codes: SavedCode[] };
  }>("/code");
  return data.data.codes;
};

export const getCodeByIdApi = async (id: string): Promise<SavedCode> => {
  const { data } = await api.get<{
    success: boolean;
    data: { code: SavedCode };
  }>(`/code/${id}`);
  return data.data.code;
};

export const saveCodeApi = async (payload: SavePayload): Promise<SavedCode> => {
  const { data } = await api.post<{
    success: boolean;
    data: { code: SavedCode };
  }>("/code", payload);
  return data.data.code;
};

export const updateCodeApi = async (
  id: string,
  payload: Partial<SavePayload>
): Promise<SavedCode> => {
  const { data } = await api.put<{
    success: boolean;
    data: { code: SavedCode };
  }>(`/code/${id}`, payload);
  return data.data.code;
};

export const deleteCodeApi = async (id: string): Promise<void> => {
  await api.delete(`/code/${id}`);
};
