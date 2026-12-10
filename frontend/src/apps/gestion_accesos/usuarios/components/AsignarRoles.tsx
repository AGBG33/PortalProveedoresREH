import { useEffect, useState } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, MenuItem, Stack, TextField, Typography } from '@mui/material';
import { useSession } from '@/core/session/useSession';
import { usePermissions } from '@/core/permissions/usePermissions';
import { consultarRoles, asignarRolUsuario } from '../../roles/services/roles.service';
import type { RolPortal } from '../../roles/tipos';
import type { UsuarioListado } from '../tipos';
interface Props {usuario:UsuarioListado;onActualizado:(usuario:UsuarioListado)=>void;onOcupado:(ocupado:boolean)=>void;ocupado:boolean;}
export default function AsignarRoles({usuario,onActualizado,onOcupado,ocupado}:Props){
  const {usuario:sesion}=useSession();const {tienePermiso}=usePermissions();
  const autorizado=usuario.id!==sesion?.id&&tienePermiso('gestion_accesos.permisos.assign')&&tienePermiso('gestion_accesos.roles.view');
  const [roles,setRoles]=useState<RolPortal[]>([]);const [seleccionado,setSeleccionado]=useState('');const [listo,setListo]=useState(false);const [error,setError]=useState('');const [aviso,setAviso]=useState('');
  useEffect(()=>{if(!autorizado)return;const c=new AbortController();consultarRoles(c.signal).then(d=>{if(!c.signal.aborted){setRoles(d);setListo(true);}}).catch(e=>{if(!c.signal.aborted)setError(e instanceof Error?e.message:'Error de consulta.');});return()=>c.abort();},[autorizado]);
  const protegido=usuario.roles.some(a=>roles.find(r=>r.id===a.id)?.protegido);
  const administrable=(r:RolPortal)=>!r.protegido&&r.permisos.every(p=>tienePermiso(p.codigo));
  const disponibles=roles.filter(r=>r.activo&&administrable(r)&&r.permisos.every(p=>p.activo&&p.aplicacion_activa)&&r.permisos.some(p=>p.codigo==='suministros.access')&&!usuario.roles.some(a=>a.id===r.id&&a.activo));
  async function cambiar(id:number,activo:boolean){if(!autorizado||!listo||protegido||ocupado)return;const r=roles.find(x=>x.id===id);if(!r||!administrable(r)||(activo&&!disponibles.some(x=>x.id===id)))return;onOcupado(true);setError('');setAviso('');try{onActualizado(await asignarRolUsuario(usuario.id,id,activo));setSeleccionado('');setAviso(activo?'Rol asignado correctamente.':'Asignación desactivada.');}catch(e){setError(e instanceof Error?e.message:'No fue posible modificar la asignación.');}finally{onOcupado(false);}}
  return <Stack spacing={2}><Typography variant="subtitle1" sx={{fontWeight:700}}>Roles asignados</Typography>{!usuario.roles.length&&<Typography variant="body2" color="text.secondary">Sin roles asignados.</Typography>}
  {usuario.roles.map(a=>{const r=roles.find(x=>x.id===a.id);return <Stack key={a.id} direction="row" spacing={1} sx={{alignItems:'center',justifyContent:'space-between',border:'1px solid',borderColor:'divider',borderRadius:2,p:1.5}}><Box><Typography variant="body2" sx={{fontWeight:600}}>{a.nombre}</Typography><Chip size="small" variant="outlined" color={a.activo&&a.rol_activo?'success':'default'} label={!a.activo?'Asignación inactiva':!a.rol_activo?'Rol deshabilitado':'Activo'}/></Box>{autorizado&&listo&&!protegido&&r&&administrable(r)&&a.activo&&<Button color="error" size="small" disabled={ocupado} onClick={()=>{if(window.confirm(`¿Retirar ${r.nombre}?`))void cambiar(r.id,false);}}>Retirar</Button>}</Stack>;})}
  {error&&<Alert severity="error">{error}</Alert>}{aviso&&<Alert severity="success">{aviso}</Alert>}{usuario.id===sesion?.id&&<Alert severity="info">No puedes modificar tus propios roles.</Alert>}{protegido&&<Alert severity="info">Las cuentas administrativas se gestionan desde Django Admin.</Alert>}{autorizado&&!listo&&!error&&<CircularProgress size={24}/>}
  {autorizado&&listo&&!protegido&&<Stack direction={{xs:'column',sm:'row'}} spacing={1}><TextField select fullWidth size="small" label="Asignar rol" value={seleccionado} disabled={ocupado} onChange={e=>setSeleccionado(e.target.value)}><MenuItem value="">Seleccionar rol</MenuItem>{disponibles.map(r=><MenuItem key={r.id} value={String(r.id)}>{r.nombre}</MenuItem>)}</TextField><Button variant="contained" disabled={!seleccionado||ocupado} onClick={()=>cambiar(Number(seleccionado),true)}>Asignar</Button></Stack>}</Stack>;
}
