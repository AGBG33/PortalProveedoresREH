
from django.contrib import admin

from .models import Aplicacion


@admin.register(Aplicacion)
class AplicacionAdmin(admin.ModelAdmin):

    list_display = (
        "codigo",
        "nombre",
        "activa",
        "orden",
        "updated_at",
    )

    list_filter = (
        "activa",
    )

    search_fields = (
        "codigo",
        "nombre",
    )

    ordering = (
        "orden",
        "nombre",
    )

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    fieldsets = (
        (
            "Información de la aplicación",
            {
                "fields": (
                    "codigo",
                    "nombre",
                    "descripcion",
                ),
            },
        ),
        (
            "Configuración",
            {
                "fields": (
                    "activa",
                    "orden",
                ),
            },
        ),
        (
            "Fechas",
            {
                "fields": (
                    "created_at",
                    "updated_at",
                ),
            },
        ),
    )
