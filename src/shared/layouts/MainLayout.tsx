import {useState} from 'react';
import {Alert,Box,Button,Divider,Drawer,Stack,Typography} from '@mui/material';
import {Link,NavLink,Outlet} from 'react-router-dom';
import {navigation} from '../../core/router/navigation';
import {PATHS} from '../../core/router/paths';
export default function MainLayout(){
 const [open,setOpen]=useState(false);
 const menu=<Stack spacing={1} sx={{p:2,width:250,minHeight:'100vh'}}><Typography variant="h3" sx={{color:'secondary.main',fontWeight:800,mt:2}}>REHAU</Typography><Typography variant="caption">Portal de proveedores</Typography><Divider sx={{my:2}}/>{navigation.map(n=><Button key={n.path} component={NavLink} to={n.path} end={n.path!='/asn'} onClick={()=>setOpen(false)} sx={{justifyContent:'flex-start',textAlign:'left',color:'text.primary','&.active':{bgcolor:'#E8F1CE',color:'#435820',fontWeight:700}}}>{n.label}</Button>)}<Box sx={{flex:1}}/><Divider/><Typography variant="body2">Proveedor de prueba</Typography><Typography variant="caption">Entorno de desarrollo</Typography><Button component={Link} to={PATHS.AUTH.LOGIN}>Salir de demostración</Button></Stack>;
 return <Box sx={{display:'flex',minHeight:'100vh'}}><Box component="aside" sx={{display:{xs:'none',md:'block'},bgcolor:'background.paper',borderRight:'1px solid',borderColor:'divider',width:250,flexShrink:0}}>{menu}</Box><Drawer open={open} onClose={()=>setOpen(false)}>{menu}</Drawer><Box component="main" sx={{flex:1,minWidth:0,p:{xs:2,md:3}}}><Button onClick={()=>setOpen(true)} sx={{display:{xs:'inline-flex',md:'none'},mb:2}}>Menú</Button><Outlet/></Box></Box>;
}
