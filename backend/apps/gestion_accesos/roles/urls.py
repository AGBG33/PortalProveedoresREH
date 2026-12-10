from django.urls import path
from .views import RolesView, DetalleRolView, PermisosView, AsignacionRolView

urlpatterns = [
    path("roles/", RolesView.as_view(), name="gestion-roles"),
    path("roles/<int:rol_id>/", DetalleRolView.as_view(), name="gestion-roles-detalle"),
    path("permisos/", PermisosView.as_view(), name="gestion-permisos"),
    path("usuarios/<int:usuario_id>/roles/", AsignacionRolView.as_view(), name="gestion-usuarios-roles"),
]
