
from django.conf import settings
from django.db import models


# ==========================================
# PERMISOS DE APLICACIONES
# ==========================================

class Permiso(models.Model):

    aplicacion = models.ForeignKey(
        "aplicaciones.Aplicacion",
        on_delete=models.PROTECT,
        related_name="permisos",
        verbose_name="Aplicación",
    )

    codigo = models.CharField(
        max_length=150,
        unique=True,
        verbose_name="Código de permiso",
    )

    nombre = models.CharField(
        max_length=150,
        verbose_name="Nombre",
    )

    descripcion = models.TextField(
        blank=True,
        default="",
        verbose_name="Descripción",
    )

    activo = models.BooleanField(
        default=True,
        verbose_name="Activo",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Fecha de creación",
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Última actualización",
    )

    class Meta:
        db_table = "core_permisos"

        verbose_name = "Permiso de aplicación"
        verbose_name_plural = "Permisos de aplicaciones"

        ordering = ["aplicacion__orden", "codigo"]

    def __str__(self):
        return f"{self.codigo} - {self.nombre}"


# ==========================================
# ROLES
# ==========================================

class Rol(models.Model):

    codigo = models.CharField(
        max_length=100,
        unique=True,
        verbose_name="Código de rol",
    )

    nombre = models.CharField(
        max_length=150,
        verbose_name="Nombre",
    )

    descripcion = models.TextField(
        blank=True,
        default="",
        verbose_name="Descripción",
    )

    permisos = models.ManyToManyField(
        Permiso,
        related_name="roles",
        blank=True,
        verbose_name="Permisos asignados",
    )

    activo = models.BooleanField(
        default=True,
        verbose_name="Activo",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Fecha de creación",
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Última actualización",
    )

    class Meta:
        db_table = "core_roles"

        verbose_name = "Rol"
        verbose_name_plural = "Roles"

        ordering = ["nombre"]

    def __str__(self):
        return f"{self.codigo} - {self.nombre}"


# ==========================================
# ASIGNACIÓN DE ROLES A USUARIOS
# ==========================================

class UsuarioRol(models.Model):

    usuario = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name="roles_asignados",
        verbose_name="Usuario",
    )

    rol = models.ForeignKey(
        Rol,
        on_delete=models.PROTECT,
        related_name="usuarios_asignados",
        verbose_name="Rol",
    )

    activo = models.BooleanField(
        default=True,
        verbose_name="Asignación activa",
    )

    asignado_por = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name="roles_otorgados",
        verbose_name="Asignado por",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Fecha de asignación",
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Última actualización",
    )

    class Meta:
        db_table = "core_usuarios_roles"

        verbose_name = "Asignación de rol"
        verbose_name_plural = "Asignaciones de roles"

        ordering = ["usuario__username", "rol__nombre"]

        constraints = [
            models.UniqueConstraint(
                fields=["usuario", "rol"],
                name="uq_usuario_rol",
            ),
        ]

    def __str__(self):
        return f"{self.usuario.username} - {self.rol.nombre}"
