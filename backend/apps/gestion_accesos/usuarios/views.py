
from rest_framework.views import APIView

from rest_framework.response import Response

from rest_framework.permissions import IsAuthenticated

from core.permisos.permissions import (
    TienePermisosPortal,
)

from .serializers import (
    FiltrosUsuariosSerializer,
    UsuarioListadoSerializer,
    ActualizarUsuarioSerializer,
    EstadoUsuarioSerializer,
)

from .services import (
    consultar_usuarios,
    obtener_resumen_usuarios,
    obtener_detalle_usuario,
    actualizar_usuario,
    cambiar_estado_usuario,
)

from .pagination import UsuariosPagination


# ==========================================
# CONSULTA DE USUARIOS
# ==========================================

class ConsultarUsuariosView(APIView):

    permission_classes = [
        IsAuthenticated,
        TienePermisosPortal,
    ]

    required_permissions = [
        "gestion_accesos.access",
        "gestion_accesos.usuarios.view",
    ]

    def get(self, request):

        filtros = FiltrosUsuariosSerializer(
            data=request.query_params.dict(),
        )

        filtros.is_valid(
            raise_exception=True,
        )

        usuarios = consultar_usuarios(
            **filtros.validated_data,
        )

        paginador = UsuariosPagination()

        pagina = paginador.paginate_queryset(
            usuarios,
            request,
            view=self,
        )

        serializer = UsuarioListadoSerializer(
            pagina,
            many=True,
        )

        return paginador.get_paginated_response(
            serializer.data,
        )


# ==========================================
# RESUMEN DE USUARIOS
# ==========================================

class ResumenUsuariosView(APIView):

    permission_classes = [
        IsAuthenticated,
        TienePermisosPortal,
    ]

    required_permissions = [
        "gestion_accesos.access",
        "gestion_accesos.usuarios.view",
    ]

    def get(self, request):

        resumen = obtener_resumen_usuarios()

        return Response(resumen)


# ==========================================
# DETALLE Y EDICIÓN DE USUARIO
# ==========================================

class DetalleUsuarioView(APIView):

    permission_classes = [
        IsAuthenticated,
        TienePermisosPortal,
    ]

    def get_permissions(self):

        self.required_permissions = [
            "gestion_accesos.access",
            "gestion_accesos.usuarios.view",
        ]

        if self.request.method not in (
            "GET",
            "HEAD",
            "OPTIONS",
        ):

            self.required_permissions.append(
                "gestion_accesos.usuarios.manage"
            )

        return super().get_permissions()

    def get(self, request, usuario_id):

        usuario = obtener_detalle_usuario(
            usuario_id
        )

        serializer = UsuarioListadoSerializer(
            usuario
        )

        return Response(serializer.data)

    def patch(self, request, usuario_id):

        serializer = ActualizarUsuarioSerializer(
            data=request.data,
        )

        serializer.is_valid(
            raise_exception=True,
        )

        usuario = actualizar_usuario(
            administrador=request.user,
            usuario_id=usuario_id,
            datos=serializer.validated_data,
        )

        return Response(
            UsuarioListadoSerializer(usuario).data
        )


# ==========================================
# CAMBIAR ESTADO DEL USUARIO
# ==========================================

class EstadoUsuarioView(APIView):

    permission_classes = [
        IsAuthenticated,
        TienePermisosPortal,
    ]

    required_permissions = [
        "gestion_accesos.access",
        "gestion_accesos.usuarios.view",
        "gestion_accesos.usuarios.manage",
    ]

    def patch(self, request, usuario_id):

        serializer = EstadoUsuarioSerializer(
            data=request.data,
        )

        serializer.is_valid(
            raise_exception=True,
        )

        usuario = cambiar_estado_usuario(
            administrador=request.user,
            usuario_id=usuario_id,
            activo=serializer.validated_data[
                "is_active"
            ],
        )

        return Response(
            UsuarioListadoSerializer(usuario).data
        )
