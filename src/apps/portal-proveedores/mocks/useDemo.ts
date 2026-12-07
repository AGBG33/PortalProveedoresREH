import { useContext } from 'react';
import { ContextoDemo } from './ContextoDemo';
export function useDemo() {
  const value = useContext(ContextoDemo);
  if (!value) throw new Error('DemoProvider requerido');
  return value;
}
