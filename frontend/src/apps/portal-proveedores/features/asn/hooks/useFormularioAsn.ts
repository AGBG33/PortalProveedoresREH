import { validarPosiciones, validarEmbalajes } from '../validaciones';
import { asnDetailPath } from '@/apps/portal-proveedores/routes/rutas';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { obtenerOrdenesCompra } from '@/apps/portal-proveedores/features/ordenes-compra/services/ordenesCompra.service';
import type { Embarque } from '../tipos';
import type { PosicionEmbarque } from '../tipos';
import { useEmbarques } from '@/apps/portal-proveedores/features/asn/hooks/useEmbarques';
const orders = obtenerOrdenesCompra();
const available = orders.flatMap((o) =>
  o.positions
    .filter((p) => p.requested > p.supplied)
    .map((p) => ({ ...p, orderId: o.id, center: o.center })),
);
export const key = (p: { orderId: string; id: string }) => `${p.orderId}-${p.id}`;
export function useFormularioAsn() {
  const { id } = useParams();
  const { shipments, save } = useEmbarques();
  const previous = shipments.find((s) => s.id === id);
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [lines, setLines] = useState<PosicionEmbarque[]>(previous?.lines ?? []);
  const [packages, setPackages] = useState(
    previous?.packages ?? [{ id: 'HU-001', type: 'Pallet' }],
  );
  const [date, setDate] = useState(previous?.date ?? '2026-11-30');
  const [arrival, setArrival] = useState(previous?.arrival ?? '2026-12-04');
  const [f, setF] = useState({ order: '', material: '', center: '', delivery: '' });
  const rows = available.filter(
    (p) =>
      p.orderId.includes(f.order) &&
      `${p.material} ${p.description}`.toLowerCase().includes(f.material.toLowerCase()) &&
      (!f.center || p.center === f.center) &&
      (!f.delivery || p.delivery === f.delivery),
  );
  const centers = new Set(lines.map((l) => orders.find((o) => o.id === l.orderId)?.center));
  const valid = validarPosiciones(lines, centers.size);
  const packingValid = validarEmbalajes(lines, packages, date, arrival);
  function update(k: string, patch: Partial<PosicionEmbarque>) {
    setLines((old) => old.map((l) => (key(l) === k ? { ...l, ...patch } : l)));
  }
  function finish() {
    if (!valid || !packingValid) return;
    const shipment: Embarque = {
      id: previous?.id ?? `DEMO-${crypto.randomUUID().slice(0, 8)}`,
      date,
      arrival,
      center: orders.find((o) => o.id === lines[0].orderId)?.center ?? '',
      company: '1000',
      status: 'Pendiente de confirmación',
      lines,
      packages: packages.filter((p) => lines.some((l) => l.packageId === p.id)),
    };
    save(shipment);
    navigate(asnDetailPath(shipment.id));
  }

  return {
    id,
    previous,
    navigate,
    step,
    setStep,
    lines,
    setLines,
    packages,
    setPackages,
    date,
    setDate,
    arrival,
    setArrival,
    f,
    setF,
    rows,
    centers,
    valid,
    packingValid,
    update,
    finish,
  };
}
