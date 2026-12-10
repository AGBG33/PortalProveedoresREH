
from django.urls import path

from .views import (
    ConsultarUsuariosView,
    ResumenUsuariosView,
    DetalleUsuarioView,
    EstadoUsuarioView,
)


urlpatterns = [

    path(
        "",
        ConsultarUsuariosView.as_view(),
        name="gestion-usuarios-listado",
    ),

    path(
        "resumen/",
        ResumenUsuariosView.as_view(),
        name="gestion-usuarios-resumen",
    ),

    path(
        "<int:usuario_id>/",
        DetalleUsuarioView.as_view(),
        name="gestion-usuarios-detalle",
    ),

    path(
        "<int:usuario_id>/estado/",
        EstadoUsuarioView.as_view(),
        name="gestion-usuarios-estado",
    ),

]
