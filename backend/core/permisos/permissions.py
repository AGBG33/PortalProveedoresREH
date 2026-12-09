
from rest_framework.permissions import BasePermission

from .services import tiene_permisos

class TienePermisosPortal(BasePermission):

    message = (
        "No tienes los permisos necesarios "
        "para realizar esta operación."
    )

    code = "permiso_denegado"

    def has_permission(self, request, view):

        usuario = request.user

        if not usuario.is_authenticated:
            return False

        if not usuario.is_active:
            return False

        permisos_requeridos = getattr(
            view,
            "required_permissions",
            None,
        )

        # Si no se definieron permisos,
        # no se autoriza la operación.

        if not permisos_requeridos:
            return False

        if isinstance(
            permisos_requeridos,
            str,
        ):
            permisos_requeridos = [
                permisos_requeridos,
            ]

        return tiene_permisos(
            usuario,
            permisos_requeridos,
        )