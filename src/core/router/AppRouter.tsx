import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import {PATHS} from './paths';
import DemoProvider from '../demo/DemoProvider';
import MainLayout from '../../shared/layouts/MainLayout';
import LoginPage from '../../modules/authentication/pages/LoginPage';
import RegisterPage from '../../modules/authentication/pages/RegisterPage';
import ForgotPasswordPage from '../../modules/authentication/pages/ForgotPasswordPage';
import ResetPasswordPage from '../../modules/authentication/pages/ResetPasswordPage';
import DashboardPage from '../../modules/dashboard/pages/DashboardPage';
import PurchaseOrdersPage from '../../modules/purchase-orders/pages/PurchaseOrdersPage';
import AsnCreatePage from '../../modules/asn/pages/AsnCreatePage';
import AsnListPage from '../../modules/asn/pages/AsnListPage';
import AsnDetailPage from '../../modules/asn/pages/AsnDetailPage';
import LabelsPage from '../../modules/documents/pages/LabelsPage';
import PackingListPage from '../../modules/documents/pages/PackingListPage';
const internalRoutes=[{path:PATHS.DASHBOARD,element:<DashboardPage/>},{path:PATHS.PURCHASE_ORDERS,element:<PurchaseOrdersPage/>},{path:PATHS.ASN.CREATE,element:<AsnCreatePage key="create"/>},{path:PATHS.ASN.EDIT,element:<AsnCreatePage key="edit"/>},{path:PATHS.ASN.LIST,element:<AsnListPage/>},{path:PATHS.ASN.DETAIL,element:<AsnDetailPage/>},{path:PATHS.DOCUMENTS.LABELS,element:<LabelsPage/>},{path:PATHS.DOCUMENTS.PACKING_LIST,element:<PackingListPage/>}];
export default function AppRouter(){return <BrowserRouter><DemoProvider><Routes><Route path={PATHS.ROOT} element={<Navigate to={PATHS.AUTH.LOGIN} replace/>}/><Route path={PATHS.AUTH.LOGIN} element={<LoginPage/>}/><Route path={PATHS.AUTH.REGISTER} element={<RegisterPage/>}/><Route path={PATHS.AUTH.FORGOT_PASSWORD} element={<ForgotPasswordPage/>}/><Route path={PATHS.AUTH.RESET_PASSWORD} element={<ResetPasswordPage/>}/>{/* Development only: replace with authenticated, authorized routes before deployment. */}{import.meta.env.DEV&&<Route element={<MainLayout/>}>{internalRoutes.map(r=><Route key={r.path} path={r.path} element={r.element}/>)}</Route>}<Route path="*" element={<Navigate to={PATHS.AUTH.LOGIN} replace/>}/></Routes></DemoProvider></BrowserRouter>}
