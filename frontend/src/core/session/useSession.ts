import { useContext } from 'react';

import { SessionContext } from './SessionContext';

export function useSession() {
  const contexto = useContext(SessionContext);

  if (!contexto) {
    throw new Error('useSession debe utilizarse dentro de SessionProvider.');
  }

  return contexto;
}
