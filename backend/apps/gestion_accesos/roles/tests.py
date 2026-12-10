from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase
from core.aplicaciones.models import Aplicacion
from core.permisos.models import Rol, Permiso, UsuarioRol
from core.permisos.services import tiene_permiso

Usuario = get_user_model()

class RolesTests(APITestCase):
    BASE = "/api/v1/gestion-accesos/"
    def setUp(self):
        self.gestor = Usuario.objects.create_user(username="gestor_prueba", tipo_usuario="INTERNO")
        self.proveedor = Usuario.objects.create_user(username="proveedor_prueba", tipo_usuario="EXTERNO")
        g = Aplicacion.objects.create(codigo="GESTION_ACCESOS", nombre="Gestión de accesos")
        s = Aplicacion.objects.create(codigo="SUMINISTROS", nombre="Suministros")
        self.rol_gestor = Rol.objects.create(codigo="GESTOR_PRUEBA", nombre="Gestor")
        for codigo in ("access", "roles.view", "roles.manage", "permisos.view", "permisos.assign", "usuarios.view", "usuarios.manage"):
            self.rol_gestor.permisos.add(Permiso.objects.create(aplicacion=g, codigo=f"gestion_accesos.{codigo}", nombre=codigo))
        self.acceso = Permiso.objects.create(aplicacion=s, codigo="suministros.access", nombre="Acceder")
        self.consulta = Permiso.objects.create(aplicacion=s, codigo="suministros.release.view", nombre="Consultar")
        self.creacion = Permiso.objects.create(aplicacion=s, codigo="suministros.asn.create", nombre="Crear")
        self.rol_gestor.permisos.add(self.acceso, self.consulta)
        UsuarioRol.objects.create(usuario=self.gestor, rol=self.rol_gestor)
        self.rol_proveedor = Rol.objects.create(codigo="PROVEEDOR_PRUEBA", nombre="Proveedor")
        self.rol_proveedor.permisos.add(self.acceso, self.consulta)
        self.client.force_authenticate(user=self.gestor)
    def crear(self, permisos):
        return self.client.post(self.BASE+"roles/", {"codigo":"NUEVO_ROL", "nombre":"Nuevo", "permiso_ids":[p.pk for p in permisos]}, format="json")
    def editar(self, rol, datos):
        return self.client.patch(f"{self.BASE}roles/{rol.pk}/", datos, format="json")
    def asignar(self, usuario, rol, activo=True):
        return self.client.patch(f"{self.BASE}usuarios/{usuario.pk}/roles/", {"rol_id":rol.pk,"activo":activo}, format="json")
    def test_consultar_roles(self):
        r=self.client.get(self.BASE+"roles/"); self.assertEqual(r.status_code,200); self.assertEqual(len(r.data),2)
    def test_consultar_permisos(self):
        r=self.client.get(self.BASE+"permisos/"); self.assertEqual(r.status_code,200); self.assertEqual(len(r.data),10)
    def test_crear_rol(self):
        self.assertEqual(self.crear([self.acceso,self.consulta]).status_code,201)
    def test_permiso_ajeno(self):
        self.assertEqual(self.crear([self.acceso,self.creacion]).status_code,403)
    def test_crear_administrativo(self):
        self.assertEqual(self.crear([self.rol_gestor.permisos.get(codigo="gestion_accesos.access")]).status_code,403)
    def test_editar_administrativo(self):
        self.assertEqual(self.editar(self.rol_gestor,{"activo":False}).status_code,403)
    def test_editar_proveedor(self):
        self.assertEqual(self.editar(self.rol_proveedor,{"nombre":"Actualizado"}).status_code,200)
        self.rol_proveedor.refresh_from_db(); self.assertEqual(self.rol_proveedor.nombre,"Actualizado")
    def test_asignar_retirar(self):
        self.assertEqual(self.asignar(self.proveedor,self.rol_proveedor).status_code,200)
        self.assertTrue(tiene_permiso(self.proveedor,"suministros.release.view"))
        self.assertEqual(self.asignar(self.proveedor,self.rol_proveedor,False).status_code,200)
        self.assertFalse(tiene_permiso(self.proveedor,"suministros.release.view"))
    def test_asignar_propio(self):
        self.assertEqual(self.asignar(self.gestor,self.rol_proveedor).status_code,403)
    def test_asignar_administrativo(self):
        self.assertEqual(self.asignar(self.proveedor,self.rol_gestor).status_code,403)
    def test_asignar_inactivo(self):
        self.rol_proveedor.activo=False; self.rol_proveedor.save()
        self.assertEqual(self.asignar(self.proveedor,self.rol_proveedor).status_code,400)
    def test_editar_propio(self):
        UsuarioRol.objects.create(usuario=self.gestor,rol=self.rol_proveedor)
        self.assertEqual(self.editar(self.rol_proveedor,{"activo":False}).status_code,403)
    def test_proveedor_sin_acceso(self):
        self.client.force_authenticate(user=self.proveedor)
        self.assertEqual(self.client.get(self.BASE+"roles/").status_code,403)
    def test_asignar_sin_permiso(self):
        self.rol_gestor.permisos.remove(self.rol_gestor.permisos.get(codigo="gestion_accesos.permisos.assign"))
        self.assertEqual(self.asignar(self.proveedor,self.rol_proveedor).status_code,403)
    def test_asignar_a_gestor(self):
        UsuarioRol.objects.create(usuario=self.proveedor,rol=self.rol_gestor)
        self.assertEqual(self.asignar(self.proveedor,self.rol_proveedor).status_code,403)
