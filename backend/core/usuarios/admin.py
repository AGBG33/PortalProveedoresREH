from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import Usuario


@admin.register(Usuario)
class UsuarioAdmin(UserAdmin):

    list_display = (
        "username",
        "email",
        "first_name",
        "last_name",
        "tipo_usuario",
        "is_active",
        "is_staff",
    )

    list_filter = (
        "tipo_usuario",
        "is_active",
        "is_staff",
        "is_superuser",
    )

    search_fields = (
        "username",
        "email",
        "first_name",
        "last_name",
        "azure_object_id",
    )

    readonly_fields = (
        "azure_object_id",
        "azure_tenant_id",
        "updated_at",
    )

    fieldsets = UserAdmin.fieldsets + (
        (
            "Identidad Microsoft Entra ID",
            {
                "fields": (
                    "azure_object_id",
                    "azure_tenant_id",
                ),
            },
        ),
        (
            "Información del portal",
            {
                "fields": (
                    "tipo_usuario",
                    "updated_at",
                ),
            },
        ),
    )