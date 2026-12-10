import { useEffect, useState } from 'react';
import { Alert, Box, Button, Chip, CircularProgress, Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Typography } from '@mui/material';
import AddOutlined from '@mui/icons-material/AddOutlined';
import RefreshOutlined from '@mui/icons-material/RefreshOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import { usePermissions } from '@/core/permissions/usePermissions';
import { consultarRoles } from '../services/roles.service';
import type { RolPortal } from '../tipos';
import RolDialog from '../components/RolDialog';
export default function ConsultarRoles(){
  const {tienePermiso}=usePermissions();
  const [roles,setRoles]=useState<RolPortal[]>([]);const [buscar,setBuscar]=useState('');const [cargando,setCargando]=useState(true);const [error,setError]=useState('');const [revision,setRevision]=useState(0);
  const [abierto,setAbierto]=useState(false);const [seleccionado,setSeleccionado]=useState<RolPortal|null>(null);
  function actualizar(){setCargando(true);setRevision(v=>v+1);}
  useEffect(()=>{const c=new AbortController();consultarRoles(c.signal).then(d=>{if(!c.signal.aborted){setRoles(d);setError('');}}).catch(e=>{if(!c.signal.aborted){setRoles([]);setError(e instanceof Error?e.message:'Error de consulta.');}}).finally(()=>{if(!c.signal.aborted)setCargando(false);});return()=>c.abort();},[revision]);
  const filtrados=roles.filter(r=>`${r.nombre} ${r.codigo}`.toLowerCase().includes(buscar.trim().toLowerCase()));
  function abrir(r:RolPortal|null){setSeleccionado(r);setAbierto(true);}
  return <Stack spacing={3}>
    <Stack direction={{xs:'column',sm:'row'}} spacing={2} sx={{justifyContent:'space-between',alignItems:{sm:'center'}}}><Box><Typography variant="caption" color="text.secondary">Gestión de accesos / Roles</Typography><Typography variant="h3" sx={{my:1}}>Roles</Typography><Typography color="text.secondary">Administra los perfiles de autorización.</Typography></Box><Stack direction="row" spacing={1}><Button variant="outlined" startIcon={<RefreshOutlined/>} disabled={cargando} onClick={actualizar}>Actualizar</Button>{tienePermiso('gestion_accesos.roles.manage')&&tienePermiso('gestion_accesos.permisos.view')&&<Button variant="contained" startIcon={<AddOutlined/>} onClick={()=>abrir(null)}>Nuevo rol</Button>}</Stack></Stack>
    <Paper variant="outlined" sx={{p:3}}><TextField fullWidth size="small" label="Buscar rol" value={buscar} onChange={e=>setBuscar(e.target.value)}/></Paper>
    {error&&<Alert severity="error">{error}</Alert>}
    <Paper variant="outlined" sx={{overflow:'hidden'}}><Typography variant="h6" sx={{p:3,fontWeight:700}}>Roles registrados</Typography>{cargando?<Box sx={{py:5,textAlign:'center'}}><CircularProgress/></Box>:!error&&<TableContainer><Table size="small" sx={{minWidth:750}}><TableHead><TableRow sx={{bgcolor:'action.hover'}}>{['ROL','PERMISOS','ASIGNACIONES','ESTADO','ACCIONES'].map(h=><TableCell key={h}>{h}</TableCell>)}</TableRow></TableHead><TableBody>{filtrados.map(r=><TableRow key={r.id} hover><TableCell sx={{py:2}}><Typography sx={{fontWeight:600}} variant="body2">{r.nombre}</Typography><Typography variant="caption">{r.codigo}</Typography>{r.protegido&&<Box><Chip size="small" label="Protegido" variant="outlined"/></Box>}</TableCell><TableCell>{r.permisos.length}</TableCell><TableCell>{r.usuarios_asignados}</TableCell><TableCell><Chip size="small" color={r.activo?'success':'default'} label={r.activo?'Activo':'Inactivo'}/></TableCell><TableCell><Button size="small" startIcon={<VisibilityOutlined/>} onClick={()=>abrir(r)}>Ver detalle</Button></TableCell></TableRow>)}{!filtrados.length&&<TableRow><TableCell colSpan={5} align="center" sx={{py:4}}>No se encontraron roles.</TableCell></TableRow>}</TableBody></Table></TableContainer>}</Paper>
    {abierto&&<RolDialog key={seleccionado?.id??'nuevo'} rol={seleccionado} onClose={()=>setAbierto(false)} onGuardado={actualizar}/>}
  </Stack>;
}
