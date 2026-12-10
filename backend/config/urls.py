
from django.contrib import admin

from django.urls import include, path


urlpatterns = [

    # ======================================
    # ADMINISTRACIÓN DE DJANGO
    # ======================================

    path(
        "admin/",
        admin.site.urls,
    ),

    # ======================================
    # API V1 - AUTENTICACIÓN
    # ======================================

    path(
        "api/v1/auth/",
        include("core.autenticacion.urls"),
    ),

    # ======================================
    # API V1 - GESTIÓN DE ACCESOS
    # ======================================

    path(
        "api/v1/gestion-accesos/",
        include("apps.gestion_accesos.urls"),
    ),

]
