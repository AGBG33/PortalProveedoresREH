
from core.aplicaciones.models import Aplicacion

from .models import Permiso, UsuarioRol

# ==========================================
# ROLES ACTIVOS DEL USUARIO
# ==========================================

def obtener_roles_activos(usuario):

    if not usuario.is_authenticated or not usuario.is_active:
        return UsuarioRol.objects.none()

    return UsuarioRol.objects.filter(
        usuario=usuario,
        activo=True,
        rol__activo=True,
    ).select_related("rol")

# ==========================================
# PERMISOS OTORGADOS POR LOS ROLES
# ==========================================

def obtener_permisos_otorgados(usuario):

    roles = obtener_roles_activos(usuario)

    return Permiso.objects.filter(

        roles__id__in=roles.values("rol_id"),

        activo=True,

        aplicacion__activa=True,

    ).distinct()

# ==========================================
# PERMISOS EFECTIVOS
# ==========================================

def obtener_permisos_efectivos(usuario):

    permisos = list(
        obtener_permisos_otorgados(usuario)
        .select_related("aplicacion")
    )

    # Identificar las aplicaciones a las que
    # el usuario tiene acceso explícito.

    aplicaciones_autorizadas = {

        permiso.aplicacion_id

        for permiso in permisos

        if permiso.codigo == (
            f"{permiso.aplicacion.codigo.lower()}.access"
        )

    }

    # Solamente devolver permisos de aplicaciones
    # cuyo acceso también esté autorizado.

    return sorted({

        permiso.codigo

        for permiso in permisos

        if permiso.aplicacion_id
        in aplicaciones_autorizadas

    })

# ==========================================
# APLICACIONES AUTORIZADAS
# ==========================================

def obtener_aplicaciones_autorizadas(
    usuario,
    permisos=None,
):

    if permisos is None:
        permisos = obtener_permisos_efectivos(usuario)

    permisos = set(permisos)

    aplicaciones = Aplicacion.objects.filter(
        activa=True,
    ).order_by(
        "orden",
        "nombre",
    )

    return [

        {
            "codigo": aplicacion.codigo,
            "nombre": aplicacion.nombre,
            "descripcion": aplicacion.descripcion,
            "orden": aplicacion.orden,
        }

        for aplicacion in aplicaciones

        if (
            f"{aplicacion.codigo.lower()}.access"
            in permisos
        )

    ]

# ==========================================
# VALIDAR UN PERMISO INDIVIDUAL
# ==========================================

def tiene_permiso(usuario, codigo):

    permisos = obtener_permisos_efectivos(usuario)

    return codigo in permisos

# ==========================================
# VALIDAR VARIOS PERMISOS
# ==========================================

def tiene_permisos(usuario, codigos):

    if not codigos:
        return False

    permisos = set(
        obtener_permisos_efectivos(usuario)
    )

    return all(
        codigo in permisos
        for codigo in codigos
    )

# ==========================================
# OBTENER AUTORIZACIÓN COMPLETA
# ==========================================

def obtener_autorizacion(usuario):

    permisos = obtener_permisos_efectivos(
        usuario
    )

    aplicaciones = obtener_aplicaciones_autorizadas(
        usuario,
        permisos,
    )

    roles = list(

        obtener_roles_activos(usuario)

        .order_by("rol__codigo")

        .values_list(
            "rol__codigo",
            flat=True,
        )

        .distinct()

    )

    return {

        "aplicaciones": aplicaciones,

        "roles": roles,

        "permisos": permisos,

    }