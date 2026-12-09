import { useEffect } from 'react';
import type { ReactNode } from 'react';

import { MsalProvider, useMsal } from '@azure/msal-react';

import { InteractionStatus } from '@azure/msal-browser';

import { msalInstance } from './msalInstance';

type AuthProviderProps = {
  children: ReactNode;
};

// ==========================================
// SINCRONIZACIÓN DE LA CUENTA ACTIVA
// ==========================================

function SessionManager({ children }: AuthProviderProps) {
  const { instance, accounts, inProgress } = useMsal();

  useEffect(() => {
    if (inProgress !== InteractionStatus.None) {
      return;
    }

    const cuentaActiva = instance.getActiveAccount();

    if (!cuentaActiva && accounts.length === 1) {
      instance.setActiveAccount(accounts[0]);

      console.info('[AUTH] Cuenta activa recuperada');
    }
  }, [instance, accounts, inProgress]);

  return <>{children}</>;
}

// ==========================================
// PROVEEDOR GLOBAL DE AUTENTICACIÓN
// ==========================================

export default function AuthProvider({ children }: AuthProviderProps) {
  return (
    <MsalProvider instance={msalInstance}>
      <SessionManager>{children}</SessionManager>
    </MsalProvider>
  );
}
