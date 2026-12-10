from django.urls import include, path

urlpatterns = [
    path("usuarios/", include("apps.gestion_accesos.usuarios.urls")),
    path("", include("apps.gestion_accesos.roles.urls")),
]
