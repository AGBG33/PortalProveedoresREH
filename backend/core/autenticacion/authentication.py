
from django.contrib.auth import get_user_model

from rest_framework.authentication import (
    BaseAuthentication,
    get_authorization_header,
)

from rest_framework.exceptions import (
    AuthenticationFailed,
    PermissionDenied,
)

from .services import validar_token_azure


Usuario = get_user_model()


class AzureADAuthentication(BaseAuthentication):

    def authenticate(self, request):

        header = get_authorization_header(request).split()

        # ==========================================
        # VALIDAR ENCABEZADO
        # ==========================================

        if not header:
            return None

        if header[0].lower() != b"bearer":
            return None

        if len(header) != 2:
            raise AuthenticationFailed(
                "Encabezado de autenticación inválido."
            )

        try:

            token = header[1].decode("ascii")

        except UnicodeDecodeError as exc:

            raise AuthenticationFailed(
                "Formato de token inválido."
            ) from exc

        # ==========================================
        # VALIDAR TOKEN DE MICROSOFT
        # ==========================================

        claims = validar_token_azure(token)

        tenant_id = claims["tid"]

        object_id = claims["oid"]

        # ==========================================
        # BUSCAR USUARIO EN DJANGO
        # ==========================================

        usuario = Usuario.objects.filter(
            azure_tenant_id=tenant_id,
            azure_object_id=object_id,
        ).first()

        # ==========================================
        # VALIDAR AUTORIZACIÓN
        # ==========================================

        if usuario is None:

            raise PermissionDenied(
                "Tu cuenta de Microsoft es válida, "
                "pero no tienes acceso autorizado al portal."
            )

        if not usuario.is_active:

            raise PermissionDenied(
                "Tu acceso al portal se encuentra deshabilitado."
            )

        return usuario, claims

    def authenticate_header(self, request):
        return "Bearer"
