from django.db import IntegrityError, transaction
from django.db.models import Count, Q
from django.contrib.auth import get_user_model
from rest_framework.exceptions import NotFound, PermissionDenied, ValidationError
from core.permisos.models import Permiso, Rol, UsuarioRol
from core.permisos.services import obtener_permisos_efectivos
from apps.gestion_accesos.usuarios.services import obtener_usuarios_base, es_usuario_administrativo, obtener_detalle_usuario

Usuario = get_user_model()

def consultar_permisos():
    return Permiso.objects.select_related("aplicacion").order_by("aplicacion__orden", "codigo")

def consultar_roles():
    return Rol.objects.prefetch_related("permisos__aplicacion").annotate(
        total_usuarios_asignados=Count("usuarios_asignados", filter=Q(usuarios_asignados__activo=True), distinct=True)
    ).order_by("nombre", "id")

def obtener_rol(rol_id):
    try:
        return Rol.objects.select_for_update().get(pk=rol_id)
    except Rol.DoesNotExist as exc:
        raise NotFound("No se encontró el rol solicitado.") from exc

def validar_rol_administrable(administrador, rol):
    permisos = list(rol.permisos.select_related("aplicacion"))
    propios = set(obtener_permisos_efectivos(administrador))
    if any(p.aplicacion.codigo != "SUMINISTROS" for p in permisos):
        raise PermissionDenied("Este rol está protegido. Utiliza Django Admin.")
    if any(p.codigo not in propios for p in permisos):
        raise PermissionDenied("No puedes administrar permisos que no posees.")

def validar_permisos_seleccionados(administrador, permiso_ids):
    ids = set(permiso_ids)
    permisos = list(Permiso.objects.filter(id__in=ids).select_related("aplicacion"))
    if not ids or len(permisos) != len(ids):
        raise ValidationError("Selecciona permisos válidos.")
    propios = set(obtener_permisos_efectivos(administrador))
    for p in permisos:
        if p.aplicacion.codigo != "SUMINISTROS" or not p.activo or not p.aplicacion.activa or p.codigo not in propios:
            raise PermissionDenied("Solo puedes otorgar permisos activos de Suministros que posees.")
    if "suministros.access" not in {p.codigo for p in permisos}:
        raise ValidationError("El rol debe incluir suministros.access.")
    return permisos

def validar_asignaciones_del_rol(administrador, rol):
    for asignacion in UsuarioRol.objects.filter(rol=rol).select_related("usuario"):
        u = asignacion.usuario
        if u.pk == administrador.pk or u.is_staff or u.is_superuser or es_usuario_administrativo(u):
            raise PermissionDenied("El rol está asignado a una cuenta protegida. Utiliza Django Admin.")

@transaction.atomic
def crear_rol(administrador, datos):
    datos = dict(datos)
    permisos = validar_permisos_seleccionados(administrador, datos.pop("permiso_ids"))
    try:
        with transaction.atomic():
            rol = Rol.objects.create(**datos)
    except IntegrityError as exc:
        raise ValidationError({"codigo": "Ya existe un rol con este código."}) from exc
    rol.permisos.set(permisos)
    return consultar_roles().get(pk=rol.pk)

@transaction.atomic
def actualizar_rol(administrador, rol_id, datos):
    rol = obtener_rol(rol_id)
    validar_rol_administrable(administrador, rol)
    validar_asignaciones_del_rol(administrador, rol)
    datos = dict(datos)
    ids = datos.pop("permiso_ids", None)
    if ids is not None:
        rol.permisos.set(validar_permisos_seleccionados(administrador, ids))
    elif datos.get("activo") is True:
        validar_permisos_seleccionados(administrador, list(rol.permisos.values_list("id", flat=True)))
    for campo in ("nombre", "descripcion", "activo"):
        if campo in datos:
            setattr(rol, campo, datos[campo])
    rol.save()
    return consultar_roles().get(pk=rol.pk)

@transaction.atomic
def asignar_rol_usuario(administrador, usuario_id, rol_id, activo):
    rol = obtener_rol(rol_id)
    validar_rol_administrable(administrador, rol)
    try:
        usuario = obtener_usuarios_base().select_for_update().get(pk=usuario_id)
    except Usuario.DoesNotExist as exc:
        raise NotFound("No se encontró el usuario solicitado.") from exc
    if usuario.pk == administrador.pk or es_usuario_administrativo(usuario):
        raise PermissionDenied("No puedes modificar roles de cuentas protegidas.")
    if activo:
        if not rol.activo:
            raise ValidationError("No puedes asignar un rol inactivo.")
        validar_permisos_seleccionados(administrador, list(rol.permisos.values_list("id", flat=True)))
        asignacion, creada = UsuarioRol.objects.get_or_create(usuario=usuario, rol=rol, defaults={"activo": True, "asignado_por": administrador})
        if not creada and not asignacion.activo:
            asignacion.activo = True
            asignacion.asignado_por = administrador
            asignacion.save(update_fields=["activo", "asignado_por", "updated_at"])
    else:
        asignacion = UsuarioRol.objects.filter(usuario=usuario, rol=rol).first()
        if asignacion is None:
            raise NotFound("El usuario no tiene asignado ese rol.")
        asignacion.activo = False
        asignacion.save(update_fields=["activo", "updated_at"])
    return obtener_detalle_usuario(usuario.pk)
