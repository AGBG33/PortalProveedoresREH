import type { Embarque, PosicionEmbarque } from './tipos';

export function validarPosiciones(lines: PosicionEmbarque[], centerCount: number) {
  return (
    lines.length > 0 &&
    centerCount === 1 &&
    lines.every(
      (line) =>
        Number.isFinite(line.quantity) &&
        line.quantity > 0 &&
        line.quantity <= line.requested - line.supplied,
    )
  );
}

export function validarEmbalajes(
  lines: PosicionEmbarque[],
  packages: Embarque['packages'],
  date: string,
  arrival: string,
) {
  return (
    lines.every((line) => packages.some((item) => item.id === line.packageId)) &&
    !!date &&
    !!arrival &&
    arrival >= date
  );
}
