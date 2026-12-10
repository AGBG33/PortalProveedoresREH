
from django.contrib.auth import get_user_model

from rest_framework.test import APITestCase

from core.aplicaciones.models import Aplicacion

from core.permisos.models import (
    Permiso,
    Rol,
    UsuarioRol,
)


Usuario = get_user_model()


class ConsultarUsuariosTests(APITestCase):

    URL_LISTADO = (
        "/api/v1/gestion-accesos/usuarios/"
    )

    URL_RESUMEN = (
        "/api/v1/gestion-accesos/usuarios/resumen/"
    )

    def setUp(self):

        # Usuario administrador del portal.

        self.gestor = Usuario.objects.create_user(
            username="gestor_prueba",
            email="gestor@example.com",
            first_name="Gestor",
            tipo_usuario="INTERNO",
        )

        # Usuario proveedor.

        self.proveedor = Usuario.objects.create_user(
            username="proveedor_prueba",
            email="proveedor@example.com",
            first_name="Proveedor",
            tipo_usuario="EXTERNO",
        )

        # Cuenta técnica de Django.

        self.admin = Usuario.objects.create_superuser(
            username="admin_prueba",
            email="admin@example.com",
            password="prueba-temporal",
        )

        # Aplicación.

        self.aplicacion = Aplicacion.objects.create(
            codigo="GESTION_ACCESOS",
            nombre="Gestión de accesos",
            activa=True,
        )

        # Permiso de acceso.

        self.permiso_acceso = Permiso.objects.create(
            aplicacion=self.aplicacion,
            codigo="gestion_accesos.access",
            nombre="Acceder",
        )

        # Permiso de consulta.

        self.permiso_consulta = Permiso.objects.create(
            aplicacion=self.aplicacion,
            codigo="gestion_accesos.usuarios.view",
            nombre="Consultar usuarios",
        )

        # Rol administrativo.

        self.rol = Rol.objects.create(
            codigo="GESTOR_PRUEBA",
            nombre="Gestor de prueba",
        )

        self.rol.permisos.add(
            self.permiso_acceso,
            self.permiso_consulta,
        )

        self.asignacion = UsuarioRol.objects.create(
            usuario=self.gestor,
            rol=self.rol,
        )

    # ======================================
    # SIN AUTENTICACIÓN
    # ======================================

    def test_sin_autenticacion(self):

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        self.assertEqual(
            respuesta.status_code,
            401,
        )

    # ======================================
    # GESTOR AUTORIZADO
    # ======================================

    def test_gestor_autorizado(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        self.assertEqual(
            respuesta.status_code,
            200,
        )

        self.assertEqual(
            respuesta.data["count"],
            2,
        )

    # ======================================
    # PROVEEDOR SIN PERMISOS
    # ======================================

    def test_proveedor_sin_permisos(self):

        self.client.force_authenticate(
            user=self.proveedor,
        )

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        self.assertEqual(
            respuesta.status_code,
            403,
        )

    # ======================================
    # ASIGNACIÓN DESACTIVADA
    # ======================================

    def test_asignacion_inactiva(self):

        self.asignacion.activo = False
        self.asignacion.save()

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        self.assertEqual(
            respuesta.status_code,
            403,
        )

    # ======================================
    # APLICACIÓN DESACTIVADA
    # ======================================

    def test_aplicacion_inactiva(self):

        self.aplicacion.activa = False
        self.aplicacion.save()

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        self.assertEqual(
            respuesta.status_code,
            403,
        )

    # ======================================
    # SIN PERMISO DE CONSULTA
    # ======================================

    def test_sin_permiso_consulta(self):

        self.rol.permisos.remove(
            self.permiso_consulta,
        )

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        self.assertEqual(
            respuesta.status_code,
            403,
        )

    # ======================================
    # EXCLUIR CUENTAS TÉCNICAS
    # ======================================

    def test_excluir_cuentas_tecnicas(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        identificadores = [

            usuario["id"]

            for usuario in respuesta.data["results"]

        ]

        self.assertNotIn(
            self.admin.id,
            identificadores,
        )

    # ======================================
    # PROTEGER INFORMACIÓN PRIVADA
    # ======================================

    def test_campos_privados(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(
            self.URL_LISTADO
        )

        usuario = respuesta.data["results"][0]

        campos_privados = [
            "password",
            "azure_object_id",
            "azure_tenant_id",
            "is_superuser",
            "is_staff",
            "user_permissions",
        ]

        for campo in campos_privados:

            self.assertNotIn(
                campo,
                usuario,
            )

    # ======================================
    # BÚSQUEDA DE USUARIOS
    # ======================================

    def test_busqueda(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(

            self.URL_LISTADO,

            {
                "buscar": "proveedor",
            },

        )

        self.assertEqual(
            respuesta.data["count"],
            1,
        )

        self.assertEqual(
            respuesta.data["results"][0]["id"],
            self.proveedor.id,
        )

    # ======================================
    # FILTRO POR TIPO
    # ======================================

    def test_filtrar_externos(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(

            self.URL_LISTADO,

            {
                "tipo_usuario": "EXTERNO",
            },

        )

        self.assertEqual(
            respuesta.data["count"],
            1,
        )

    # ======================================
    # FILTRO POR ESTADO
    # ======================================

    def test_filtrar_inactivos(self):

        self.proveedor.is_active = False
        self.proveedor.save()

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(

            self.URL_LISTADO,

            {
                "activo": "false",
            },

        )

        self.assertEqual(
            respuesta.data["count"],
            1,
        )

        self.assertFalse(
            respuesta.data["results"][0]["is_active"],
        )

    # ======================================
    # PAGINACIÓN
    # ======================================

    def test_paginacion(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(

            self.URL_LISTADO,

            {
                "page": 1,
                "page_size": 1,
            },

        )

        self.assertEqual(
            respuesta.data["count"],
            2,
        )

        self.assertEqual(
            len(respuesta.data["results"]),
            1,
        )

        self.assertEqual(
            respuesta.data["total_pages"],
            2,
        )

    # ======================================
    # VALIDAR FILTROS INCORRECTOS
    # ======================================

    def test_filtro_invalido(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(

            self.URL_LISTADO,

            {
                "tipo_usuario": "INVALIDO",
            },

        )

        self.assertEqual(
            respuesta.status_code,
            400,
        )

    # ======================================
    # INDICADORES GENERALES
    # ======================================

    def test_resumen_usuarios(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.get(
            self.URL_RESUMEN,
        )

        self.assertEqual(
            respuesta.status_code,
            200,
        )

        self.assertEqual(
            respuesta.data["total"],
            2,
        )

        self.assertEqual(
            respuesta.data["externos"],
            1,
        )

    # ======================================
    # RESUMEN SIN PERMISOS
    # ======================================

    def test_resumen_sin_permisos(self):

        self.client.force_authenticate(
            user=self.proveedor,
        )

        respuesta = self.client.get(
            self.URL_RESUMEN,
        )

        self.assertEqual(
            respuesta.status_code,
            403,
        )

    # ======================================
    # IMPEDIR MODIFICACIONES
    # ======================================

    def test_post_no_permitido(self):

        self.client.force_authenticate(
            user=self.gestor,
        )

        respuesta = self.client.post(
            self.URL_LISTADO,
            {},
            format="json",
        )

        self.assertEqual(
            respuesta.status_code,
            405,
        )
