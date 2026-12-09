import { createContext } from 'react';

import type { ContextoSesion } from './tipos';

export const SessionContext = createContext<ContextoSesion | null>(null);
