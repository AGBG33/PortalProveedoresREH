import { useEffect, useState } from 'react';
import { Alert, Box, Button, Checkbox, CircularProgress, Dialog, DialogActions, DialogContent, DialogTitle, Divider, FormControlLabel, Stack, Switch, TextField, Typography } from '@mui/material';
import { usePermissions } from '@/core/permissions/usePermissions';
import { useSession } from '@/core/session/useSession';
import { consultarPermisos, crearRol, actualizarRol } from '../services/roles.service';
import type { DatosRol, PermisoPortal, RolPortal } from '../tipos';
interface Props { rol: RolPortal | null; onClose: () => void; onGuardado: () => void; }
export default function RolDialog({rol,onClose,onGuardado}: Props) {
  const {tienePermiso}=usePermissions();
  const {roles: propios}=useSession();
  const puedeEditar=tienePermiso('gestion_accesos.roles.manage') && tienePermiso('gestion_accesos.permisos.view') && !rol?.protegido && (!rol || (!propios.includes(rol.codigo) && rol.permisos.every(p=>tienePermiso(p.codigo))));
  const [datos,setDatos]=useState<DatosRol>({codigo:rol?.codigo??'',nombre:rol?.nombre??'',descripcion:rol?.descripcion??'',activo:rol?.activo??true,permiso_ids:rol?.permisos.map(p=>p.id)??[]});
  const [permisos,setPermisos]=useState<PermisoPortal[]>(rol?.permisos??[]);
  const [cargando,setCargando]=useState(puedeEditar);
  const [listo,setListo]=useState(false);
  const [ocupado,setOcupado]=useState(false);
  const [error,setError]=useState('');
  useEffect(()=>{
    if (!puedeEditar) return;
    const c=new AbortController();
    consultarPermisos(c.signal).then(p=>{if(!c.signal.aborted){setPermisos(p);setListo(true);}}).catch(e=>{if(!c.signal.aborted)setError(e instanceof Error?e.message:'Error al consultar permisos.');}).finally(()=>{if(!c.signal.aborted)setCargando(false);});
    return ()=>c.abort();
  },[puedeEditar]);
  const editable=puedeEditar&&listo&&!cargando&&!ocupado;
  async function guardar(){
    if(!editable)return;
    if(!datos.nombre.trim()||(!rol&&!/^[A-Z][A-Z0-9_]*$/.test(datos.codigo))||!permisos.some(p=>p.codigo==='suministros.access'&&datos.permiso_ids.includes(p.id))){setError('Captura nombre, código válido y permiso de acceso a Suministros.');return;}
    setOcupado(true);setError('');
    try {const {codigo,...rest}=datos; const payload={...rest,nombre:rest.nombre.trim()}; if(rol)await actualizarRol(rol.id,payload);else await crearRol({codigo,...payload});onGuardado();onClose();}
    catch(e){setError(e instanceof Error?e.message:'No fue posible guardar.');}finally{setOcupado(false);}
  }
  return <Dialog open fullWidth maxWidth="md" onClose={()=>{if(!ocupado)onClose();}}>
    <DialogTitle>{!rol?'Crear rol':puedeEditar?'Editar rol':'Detalle del rol'}</DialogTitle>
    <DialogContent dividers><Stack spacing={3}>
      {error&&<Alert severity="error">{error}</Alert>}{!puedeEditar&&<Alert severity="info">Rol de solo lectura. Los roles administrativos, propios o con permisos ajenos se gestionan desde Django Admin.</Alert>}
      <Stack direction={{xs:'column',sm:'row'}} spacing={2}>
      <TextField fullWidth label="Código" value={datos.codigo} disabled={!!rol||!editable} onChange={e=>setDatos(v=>({...v,codigo:e.target.value.toUpperCase().replace(/\s/g,'_')}))} slotProps={{htmlInput:{maxLength:100}}}/>
      <TextField fullWidth label="Nombre" value={datos.nombre} disabled={!editable} onChange={e=>setDatos(v=>({...v,nombre:e.target.value}))} slotProps={{htmlInput:{maxLength:150}}}/></Stack>
      <TextField label="Descripción" multiline minRows={2} value={datos.descripcion} disabled={!editable} onChange={e=>setDatos(v=>({...v,descripcion:e.target.value}))}/>
      <FormControlLabel label="Rol activo" control={<Switch checked={datos.activo} disabled={!editable} onChange={e=>setDatos(v=>({...v,activo:e.target.checked}))}/>}/><Divider/>
      <Typography variant="h6" sx={{fontWeight:700}}>Permisos del rol ({datos.permiso_ids.length})</Typography>
      {cargando&&<CircularProgress size={28}/>}
      {[...new Set(permisos.map(p=>p.aplicacion))].map(app=><Box key={app} sx={{border:'1px solid',borderColor:'divider',borderRadius:2,p:2}}>
        <Typography sx={{fontWeight:700,mb:1}}>{permisos.find(p=>p.aplicacion===app)?.aplicacion_nombre}</Typography>
        <Stack>{permisos.filter(p=>p.aplicacion===app).map(p=><FormControlLabel key={p.id} disabled={!editable||!p.activo||!p.aplicacion_activa||p.aplicacion!=='SUMINISTROS'||!tienePermiso(p.codigo)} control={<Checkbox checked={datos.permiso_ids.includes(p.id)} onChange={()=>setDatos(v=>({...v,permiso_ids:v.permiso_ids.includes(p.id)?v.permiso_ids.filter(id=>id!==p.id):[...v.permiso_ids,p.id]}))}/>} label={<Box><Typography variant="body2">{p.nombre}</Typography><Typography variant="caption" color="text.secondary">{p.codigo}</Typography></Box>}/>)}</Stack></Box>)}
    </Stack></DialogContent><DialogActions><Button disabled={ocupado} onClick={onClose}>Cerrar</Button>{puedeEditar&&<Button variant="contained" disabled={!editable} onClick={guardar}>{ocupado?'Guardando...':'Guardar rol'}</Button>}</DialogActions>
  </Dialog>;
}
