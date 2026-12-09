
from django.contrib import admin

from django.urls import include, path


urlpatterns = [

    # ==========================================
    # ADMINISTRACIÓN DE DJANGO
    # ==========================================

    path(
        "admin/",
        admin.site.urls,
    ),

    # ==========================================
    # API V1 - AUTENTICACIÓN
    # ==========================================

    path(
        "api/v1/auth/",
        include("core.autenticacion.urls"),
    ),

]
