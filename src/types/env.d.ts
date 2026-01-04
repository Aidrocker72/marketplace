// src/types/env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly NODE_ENV?: string;
  readonly VITE_APP_TITLE?: string;
  // Добавляем другие возможные переменные окружения
  readonly VITE_BASE_URL?: string;
  readonly VITE_TIMEOUT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
