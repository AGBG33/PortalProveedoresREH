import type { AccountInfo } from '@azure/msal-browser';

import { apiClient } from '@/core/api/apiClient';

import type { RespuestaSesion } from './tipos';

export async function obtenerSesion(
  account: AccountInfo,
  signal?: AbortSignal,
): Promise<RespuestaSesion> {
  return apiClient.get<RespuestaSesion>('/auth/me/', {
    account,
    signal,
  });
}
