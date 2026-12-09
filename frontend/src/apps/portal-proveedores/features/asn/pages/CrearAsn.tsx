import { Alert, Button, Stack, Stepper, Step, StepLabel } from '@mui/material';
import { PageHeader, Panel } from '@/shared/components/PortalUI';
import { PATHS } from '@/apps/portal-proveedores/routes/rutas';
import { useFormularioAsn } from '../hooks/useFormularioAsn';
import PasoPosicionesAsn from '../components/PasoPosicionesAsn';
import PasoEmbalajesAsn from '../components/PasoEmbalajesAsn';
import PasoRevisionAsn from '../components/PasoRevisionAsn';
export default function CrearAsn() {
  const wizard = useFormularioAsn();
  const { id, previous, navigate, step, setStep, valid, packingValid, finish } = wizard;
  if (id && (!previous || previous.status === 'Contabilizado'))
    return <Alert severity="warning">ASN no disponible para modificación.</Alert>;
  return (
    <>
      <PageHeader
        title={id ? 'Modificar ASN' : 'Crear ASN'}
        description="Selecciona órdenes, cantidades y embalajes."
        action={<Button onClick={() => navigate(PATHS.ASN.LIST)}>Cancelar</Button>}
      />
      <Panel>
        <Stepper activeStep={step} alternativeLabel>
          {['Órdenes y posiciones', 'Embalajes HU', 'Revisión'].map((s) => (
            <Step key={s}>
              <StepLabel>{s}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Panel>
      {step === 0 && <PasoPosicionesAsn wizard={wizard} />}
      {step === 1 && <PasoEmbalajesAsn wizard={wizard} />}
      {step === 2 && <PasoRevisionAsn wizard={wizard} />}
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          bgcolor: 'background.paper',
          p: 2,
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 2,
        }}
      >
        <Button disabled={step === 0} onClick={() => setStep((s) => s - 1)}>
          Anterior
        </Button>
        {step < 2 ? (
          <Button
            variant="contained"
            disabled={step === 0 ? !valid : !packingValid}
            onClick={() => setStep((s) => s + 1)}
          >
            Siguiente
          </Button>
        ) : (
          <Button variant="contained" onClick={finish} disabled={!valid || !packingValid}>
            Guardar ASN
          </Button>
        )}
      </Stack>
    </>
  );
}
