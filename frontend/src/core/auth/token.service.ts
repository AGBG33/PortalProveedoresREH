import type { AccountInfo } from '@azure/msal-browser';

import { msalInstance } from './msalInstance';

const API_SCOPE = import.meta.env.VITE_AZURE_API_SCOPE;

export async function obtenerTokenApi(cuenta?: AccountInfo): Promise<string> {
  if (!API_SCOPE) {
    throw new Error('No se ha configurado VITE_AZURE_API_SCOPE.');
  }

  const cuentas = msalInstance.getAllAccounts();

  const cuentaActiva =
    cuenta ?? msalInstance.getActiveAccount() ?? (cuentas.length === 1 ? cuentas[0] : undefined);

  if (!cuentaActiva) {
    throw new Error('No existe una cuenta activa de Microsoft.');
  }

  const resultado = await msalInstance.acquireTokenSilent({
    account: cuentaActiva,
    scopes: [API_SCOPE],
  });

  if (!resultado.accessToken) {
    throw new Error('Microsoft no devolvió un token de acceso.');
  }

  return resultado.accessToken;
}
