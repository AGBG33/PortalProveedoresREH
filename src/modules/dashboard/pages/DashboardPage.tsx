import {Box,Button,Typography} from '@mui/material';
import {Link} from 'react-router-dom';
import {PageHeader,Panel} from '../../../shared/components/PortalUI';
import {PATHS} from '../../../core/router/paths';
import {orders,orderStatus} from '../../../core/demo/data';
import {useDemo} from '../../../core/demo/useDemo';
export default function DashboardPage(){const {shipments}=useDemo();return <><PageHeader title="Inicio" description="Bienvenido al portal de proveedores"/><Box sx={{display:'grid',gridTemplateColumns:{xs:'1fr',md:'repeat(3,1fr)'},gap:2}}>{[{title:'Órdenes pendientes',count:orders.filter(o=>orderStatus(o)!=='Completada').length,path:PATHS.PURCHASE_ORDERS},{title:'ASN pendientes',count:shipments.filter(s=>s.status!=='Contabilizado').length,path:PATHS.ASN.LIST},{title:'ASN contabilizados',count:shipments.filter(s=>s.status==='Contabilizado').length,path:PATHS.ASN.LIST}].map(c=><Panel key={c.title} title={c.title}><Typography variant="h1" color="primary">{c.count}</Typography><Button component={Link} to={c.path}>Consultar</Button></Panel>)}</Box><Panel title="Accesos rápidos"><Button variant="contained" component={Link} to={PATHS.ASN.CREATE}>Crear ASN</Button> <Button component={Link} to={PATHS.DOCUMENTS.LABELS}>Imprimir etiquetas</Button></Panel></> }
