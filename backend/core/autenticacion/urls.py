
from django.urls import path

from .views import UsuarioSesionView


urlpatterns = [

    path(
        "me/",
        UsuarioSesionView.as_view(),
        name="usuario-sesion",
    ),

]
