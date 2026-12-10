from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from core.permisos.permissions import TienePermisosPortal
from apps.gestion_accesos.usuarios.serializers import UsuarioListadoSerializer
from .serializers import PermisoSerializer, RolSerializer, CrearRolSerializer, ActualizarRolSerializer, AsignarRolSerializer
from .services import consultar_permisos, consultar_roles, crear_rol, actualizar_rol, asignar_rol_usuario

class PermisosView(APIView):
    permission_classes = [IsAuthenticated, TienePermisosPortal]
    required_permissions = ["gestion_accesos.access", "gestion_accesos.permisos.view"]
    def get(self, request):
        return Response(PermisoSerializer(consultar_permisos(), many=True).data)

class RolesView(APIView):
    permission_classes = [IsAuthenticated, TienePermisosPortal]
    def get_permissions(self):
        self.required_permissions = ["gestion_accesos.access", "gestion_accesos.roles.view"]
        if self.request.method == "POST":
            self.required_permissions.append("gestion_accesos.roles.manage")
        return super().get_permissions()
    def get(self, request):
        return Response(RolSerializer(consultar_roles(), many=True).data)
    def post(self, request):
        s = CrearRolSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        return Response(RolSerializer(crear_rol(request.user, s.validated_data)).data, status=201)

class DetalleRolView(APIView):
    permission_classes = [IsAuthenticated, TienePermisosPortal]
    required_permissions = ["gestion_accesos.access", "gestion_accesos.roles.view", "gestion_accesos.roles.manage"]
    def patch(self, request, rol_id):
        s = ActualizarRolSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        return Response(RolSerializer(actualizar_rol(request.user, rol_id, s.validated_data)).data)

class AsignacionRolView(APIView):
    permission_classes = [IsAuthenticated, TienePermisosPortal]
    required_permissions = ["gestion_accesos.access", "gestion_accesos.usuarios.view", "gestion_accesos.roles.view", "gestion_accesos.permisos.assign"]
    def patch(self, request, usuario_id):
        s = AsignarRolSerializer(data=request.data)
        s.is_valid(raise_exception=True)
        usuario = asignar_rol_usuario(request.user, usuario_id, **s.validated_data)
        return Response(UsuarioListadoSerializer(usuario).data)
