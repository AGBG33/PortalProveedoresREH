
from django.contrib.auth import get_user_model

from django.db.models import (
    Q,
    Count,
    Prefetch,
)

from core.permisos.models import UsuarioRol

from django.db import transaction

from rest_framework.exceptions import (
    NotFound,
    PermissionDenied,
)


Usuario = get_user_model()


# ==========================================
# CONSULTA BASE DE USUARIOS
# ==========================================

def obtener_usuarios_base():

    return Usuario.objects.filter(

        is_superuser=False,

        is_staff=False,

    )


# ==========================================
# CONSULTAR USUARIOS
# ==========================================

def consultar_usuarios(
    buscar="",
    tipo_usuario=None,
    activo=None,
):

    asignaciones = (
        UsuarioRol.objects
        .select_related("rol")
        .order_by("rol__nombre")
    )

    usuarios = (
        obtener_usuarios_base()

        .prefetch_related(

            Prefetch(
                "roles_asignados",

                queryset=asignaciones,

                to_attr="asignaciones_consulta",
            )

        )
    )

    # ======================================
    # BÚSQUEDA POR NOMBRE O CORREO
    # ======================================

    buscar = buscar.strip()

    if buscar:

        palabras = buscar.split()

        for palabra in palabras:

            usuarios = usuarios.filter(

                Q(username__icontains=palabra)

                | Q(email__icontains=palabra)

                | Q(first_name__icontains=palabra)

                | Q(last_name__icontains=palabra)

            )

    # ======================================
    # FILTRO POR TIPO DE USUARIO
    # ======================================

    if tipo_usuario is not None:

        usuarios = usuarios.filter(
            tipo_usuario=tipo_usuario,
        )

    # ======================================
    # FILTRO POR ESTADO
    # ======================================

    if activo is not None:

        usuarios = usuarios.filter(
            is_active=activo,
        )

    # ======================================
    # ORDENAMIENTO
    # ======================================

    return usuarios.order_by(

        "first_name",

        "last_name",

        "username",

        "id",

    )


# ==========================================
# INDICADORES GENERALES
# ==========================================

def obtener_resumen_usuarios():

    return obtener_usuarios_base().aggregate(

        total=Count("id"),

        activos=Count(
            "id",
            filter=Q(is_active=True),
        ),

        inactivos=Count(
            "id",
            filter=Q(is_active=False),
        ),

        internos=Count(
            "id",
            filter=Q(tipo_usuario="INTERNO"),
        ),

        externos=Count(
            "id",
            filter=Q(tipo_usuario="EXTERNO"),
        ),

        vinculados=Count(
            "id",
            filter=Q(
                azure_tenant_id__isnull=False,
                azure_object_id__isnull=False,
            ),
        ),

    )


# ==========================================
# DETALLE INDIVIDUAL
# ==========================================

def obtener_detalle_usuario(usuario_id):

    try:
        return consultar_usuarios().get(
            pk=usuario_id,
        )

    except Usuario.DoesNotExist as exc:
        raise NotFound(
            "No se encontró el usuario solicitado."
        ) from exc


# ==========================================
# USUARIO PARA MODIFICACIÓN
# ==========================================

def obtener_usuario_para_modificacion(usuario_id):

    try:

        return (
            obtener_usuarios_base()
            .select_for_update()
            .get(pk=usuario_id)
        )

    except Usuario.DoesNotExist as exc:

        raise NotFound(
            "No se encontró el usuario solicitado."
        ) from exc


# ==========================================
# PROTEGER CUENTAS ADMINISTRATIVAS
# ==========================================

def es_usuario_administrativo(usuario):

    return UsuarioRol.objects.filter(
        usuario=usuario,
        rol__permisos__aplicacion__codigo=(
            "GESTION_ACCESOS"
        ),
    ).exists()


def validar_modificacion_usuario(
    administrador,
    usuario,
    cambiar_estado=False,
):

    if administrador.pk == usuario.pk:

        if cambiar_estado:
            raise PermissionDenied(
                "No puedes modificar el estado "
                "de tu propia cuenta."
            )

        return

    if es_usuario_administrativo(usuario):

        raise PermissionDenied(
            "Las cuentas administrativas deben "
            "gestionarse desde Django Admin."
        )


# ==========================================
# ACTUALIZAR DATOS GENERALES
# ==========================================

@transaction.atomic
def actualizar_usuario(
    administrador,
    usuario_id,
    datos,
):

    usuario = obtener_usuario_para_modificacion(
        usuario_id
    )

    validar_modificacion_usuario(
        administrador,
        usuario,
    )

    campos = []

    for campo in ("first_name", "last_name"):

        if campo in datos:

            setattr(
                usuario,
                campo,
                datos[campo],
            )

            campos.append(campo)

    if campos:

        usuario.save(
            update_fields=[
                *campos,
                "updated_at",
            ],
        )

    return obtener_detalle_usuario(usuario.pk)


# ==========================================
# ACTIVAR / DESACTIVAR USUARIO
# ==========================================

@transaction.atomic
def cambiar_estado_usuario(
    administrador,
    usuario_id,
    activo,
):

    usuario = obtener_usuario_para_modificacion(
        usuario_id
    )

    validar_modificacion_usuario(
        administrador,
        usuario,
        cambiar_estado=True,
    )

    usuario.is_active = activo

    usuario.save(
        update_fields=[
            "is_active",
            "updated_at",
        ],
    )

    return obtener_detalle_usuario(usuario.pk)
