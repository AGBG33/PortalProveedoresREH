
from django.contrib import admin

from .models import Permiso, Rol, UsuarioRol


# ==========================================
# ADMINISTRACIÓN DE PERMISOS
# ==========================================

@admin.register(Permiso)
class PermisoAdmin(admin.ModelAdmin):

    list_display = (
        "codigo",
        "nombre",
        "aplicacion",
        "activo",
        "updated_at",
    )

    list_filter = (
        "aplicacion",
        "activo",
    )

    search_fields = (
        "codigo",
        "nombre",
        "aplicacion__nombre",
    )

    list_select_related = (
        "aplicacion",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )


# ==========================================
# ADMINISTRACIÓN DE ROLES
# ==========================================

@admin.register(Rol)
class RolAdmin(admin.ModelAdmin):

    list_display = (
        "codigo",
        "nombre",
        "activo",
        "updated_at",
    )

    list_filter = (
        "activo",
    )

    search_fields = (
        "codigo",
        "nombre",
    )

    filter_horizontal = (
        "permisos",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )


# ==========================================
# ASIGNACIONES DE USUARIOS
# ==========================================

@admin.register(UsuarioRol)
class UsuarioRolAdmin(admin.ModelAdmin):

    list_display = (
        "usuario",
        "rol",
        "activo",
        "asignado_por",
        "created_at",
    )

    list_filter = (
        "activo",
        "rol",
    )

    search_fields = (
        "usuario__username",
        "usuario__email",
        "rol__nombre",
        "rol__codigo",
    )

    autocomplete_fields = (
        "usuario",
        "rol",
    )

    list_select_related = (
        "usuario",
        "rol",
        "asignado_por",
    )

    readonly_fields = (
        "asignado_por",
        "created_at",
        "updated_at",
    )

    def save_model(self, request, obj, form, change):

        if not change:
            obj.asignado_por = request.user

        super().save_model(
            request,
            obj,
            form,
            change,
        )
