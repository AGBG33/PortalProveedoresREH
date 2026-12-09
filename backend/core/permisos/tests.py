
from django.test import TestCase

from django.contrib.auth import get_user_model

from core.aplicaciones.models import Aplicacion

from .models import Permiso, Rol, UsuarioRol

from .services import (
    obtener_autorizacion,
    tiene_permiso,
    tiene_permisos,
)

Usuario = get_user_model()

class AutorizacionTests(TestCase):

    def setUp(self):

        self.usuario = Usuario.objects.create_user(
            username="usuario_prueba",
            password=None,
            is_active=True,
        )

        self.aplicacion = Aplicacion.objects.create(
            codigo="SUMINISTROS",
            nombre="Suministros",
            activa=True,
        )

        self.permiso_acceso = Permiso.objects.create(

            aplicacion=self.aplicacion,

            codigo="suministros.access",

            nombre="Acceder a Suministros",

            activo=True,

        )

        self.permiso_crear = Permiso.objects.create(

            aplicacion=self.aplicacion,

            codigo="suministros.asn.create",

            nombre="Crear ASN",

            activo=True,

        )

        self.rol = Rol.objects.create(

            codigo="ROL_PRUEBA",

            nombre="Rol de prueba",

            activo=True,

        )

        self.rol.permisos.add(
            self.permiso_acceso,
            self.permiso_crear,
        )

        self.asignacion = UsuarioRol.objects.create(

            usuario=self.usuario,

            rol=self.rol,

            activo=True,

        )

    # ==========================================
    # USUARIO AUTORIZADO
    # ==========================================

    def test_usuario_con_permiso(self):

        self.assertTrue(

            tiene_permiso(
                self.usuario,
                "suministros.asn.create",
            )

        )

    # ==========================================
    # PERMISO NO ASIGNADO
    # ==========================================

    def test_permiso_no_asignado(self):

        self.assertFalse(

            tiene_permiso(
                self.usuario,
                "suministros.asn.submit",
            )

        )

    # ==========================================
    # USUARIO INACTIVO
    # ==========================================

    def test_usuario_inactivo(self):

        self.usuario.is_active = False
        self.usuario.save()

        self.assertFalse(

            tiene_permiso(
                self.usuario,
                "suministros.asn.create",
            )

        )

    # ==========================================
    # ASIGNACIÓN INACTIVA
    # ==========================================

    def test_asignacion_inactiva(self):

        self.asignacion.activo = False
        self.asignacion.save()

        self.assertFalse(

            tiene_permiso(
                self.usuario,
                "suministros.asn.create",
            )

        )

    # ==========================================
    # ROL INACTIVO
    # ==========================================

    def test_rol_inactivo(self):

        self.rol.activo = False
        self.rol.save()

        self.assertFalse(

            tiene_permiso(
                self.usuario,
                "suministros.asn.create",
            )

        )

    # ==========================================
    # PERMISO INACTIVO
    # ==========================================

    def test_permiso_inactivo(self):

        self.permiso_crear.activo = False
        self.permiso_crear.save()

        self.assertFalse(

            tiene_permiso(
                self.usuario,
                "suministros.asn.create",
            )

        )

    # ==========================================
    # APLICACIÓN INACTIVA
    # ==========================================

    def test_aplicacion_inactiva(self):

        self.aplicacion.activa = False
        self.aplicacion.save()

        autorizacion = obtener_autorizacion(
            self.usuario
        )

        self.assertEqual(
            autorizacion["aplicaciones"],
            [],
        )

        self.assertEqual(
            autorizacion["permisos"],
            [],
        )

    # ==========================================
    # OPERACIÓN SIN ACCESO A LA APLICACIÓN
    # ==========================================

    def test_sin_permiso_de_acceso(self):

        self.rol.permisos.remove(
            self.permiso_acceso
        )

        self.assertFalse(

            tiene_permiso(
                self.usuario,
                "suministros.asn.create",
            )

        )

    # ==========================================
    # VARIOS PERMISOS REQUERIDOS
    # ==========================================

    def test_varios_permisos(self):

        self.assertTrue(

            tiene_permisos(
                self.usuario,
                [
                    "suministros.access",
                    "suministros.asn.create",
                ],
            )

        )

        self.assertFalse(

            tiene_permisos(
                self.usuario,
                [
                    "suministros.access",
                    "suministros.asn.submit",
                ],
            )

        )

    # ==========================================
    # ROLES ACUMULATIVOS
    # ==========================================

    def test_roles_acumulativos(self):

        permiso_editar = Permiso.objects.create(

            aplicacion=self.aplicacion,

            codigo="suministros.asn.edit",

            nombre="Editar ASN",

            activo=True,

        )

        segundo_rol = Rol.objects.create(

            codigo="SEGUNDO_ROL",

            nombre="Segundo rol",

            activo=True,

        )

        segundo_rol.permisos.add(
            permiso_editar
        )

        UsuarioRol.objects.create(

            usuario=self.usuario,

            rol=segundo_rol,

            activo=True,

        )

        permisos = obtener_autorizacion(
            self.usuario
        )["permisos"]

        self.assertIn(
            "suministros.asn.create",
            permisos,
        )

        self.assertIn(
            "suministros.asn.edit",
            permisos,
        )