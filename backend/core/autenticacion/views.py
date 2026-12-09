
from rest_framework.views import APIView

from rest_framework.response import Response

from rest_framework.permissions import IsAuthenticated

from core.permisos.services import (
    obtener_autorizacion,
)

from .serializers import UsuarioSesionSerializer

class UsuarioSesionView(APIView):

    permission_classes = [
        IsAuthenticated,
    ]

    def get(self, request):

        usuario = request.user

        serializer = UsuarioSesionSerializer(
            usuario
        )

        autorizacion = obtener_autorizacion(
            usuario
        )

        return Response({

            "autenticado": True,

            "usuario": serializer.data,

            "aplicaciones": (
                autorizacion["aplicaciones"]
            ),

            "roles": (
                autorizacion["roles"]
            ),

            "permisos": (
                autorizacion["permisos"]
            ),

        })