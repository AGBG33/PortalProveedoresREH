import { useDemo } from '@/apps/portal-proveedores/mocks/useDemo';

// Acceso al estado de embarques de la demostración.
// La futura implementación HTTP mantendrá el acceso centralizado aquí.
export function useEmbarques() {
  return useDemo();
}
