
# ==========================================
# PERMISOS DE SUMINISTROS
# ==========================================

PERMISOS_SUMINISTROS = [

    (
        "suministros.access",
        "Acceder a Suministros",
    ),
    (
        "suministros.release.view",
        "Consultar Release",
    ),
    (
        "suministros.asn.view",
        "Consultar ASN",
    ),
    (
        "suministros.asn.create",
        "Crear ASN",
    ),
    (
        "suministros.asn.edit",
        "Editar ASN",
    ),
    (
        "suministros.asn.submit",
        "Enviar ASN",
    ),
    (
        "suministros.etiquetas.view",
        "Consultar e imprimir etiquetas",
    ),
    (
        "suministros.packing_list.view",
        "Consultar Packing List",
    ),

]


# ==========================================
# PERMISOS DE GESTIÓN DE ACCESOS
# ==========================================

PERMISOS_GESTION_ACCESOS = [

    (
        "gestion_accesos.access",
        "Acceder a Gestión de accesos",
    ),
    (
        "gestion_accesos.solicitudes.view",
        "Consultar solicitudes",
    ),
    (
        "gestion_accesos.solicitudes.manage",
        "Administrar solicitudes",
    ),
    (
        "gestion_accesos.invitaciones.view",
        "Consultar invitaciones",
    ),
    (
        "gestion_accesos.invitaciones.manage",
        "Administrar invitaciones",
    ),
    (
        "gestion_accesos.usuarios.view",
        "Consultar usuarios",
    ),
    (
        "gestion_accesos.usuarios.manage",
        "Administrar usuarios",
    ),
    (
        "gestion_accesos.proveedores.view",
        "Consultar proveedores",
    ),
    (
        "gestion_accesos.proveedores.manage",
        "Administrar asociaciones de proveedores",
    ),
    (
        "gestion_accesos.roles.view",
        "Consultar roles",
    ),
    (
        "gestion_accesos.roles.manage",
        "Administrar roles",
    ),
    (
        "gestion_accesos.permisos.view",
        "Consultar permisos",
    ),
    (
        "gestion_accesos.permisos.assign",
        "Administrar asignaciones de acceso",
    ),
    (
        "gestion_accesos.auditoria.view",
        "Consultar auditoría",
    ),

]


# ==========================================
# CATÁLOGO GENERAL DE PERMISOS
# ==========================================

PERMISOS_POR_APLICACION = {

    "SUMINISTROS": PERMISOS_SUMINISTROS,

    "GESTION_ACCESOS": PERMISOS_GESTION_ACCESOS,

}


# ==========================================
# ROLES INICIALES
# ==========================================

ROLES_INICIALES = [

    {
        "codigo": "PROVEEDOR_OPERATIVO",

        "nombre": "Proveedor operativo",

        "descripcion": (
            "Consulta y operación de los procesos "
            "de Suministros y ASN."
        ),

        "permisos": [
            "suministros.access",
            "suministros.release.view",
            "suministros.asn.view",
            "suministros.asn.create",
            "suministros.asn.edit",
            "suministros.asn.submit",
            "suministros.etiquetas.view",
            "suministros.packing_list.view",
        ],
    },

    {
        "codigo": "PROVEEDOR_CONSULTA",

        "nombre": "Proveedor consulta",

        "descripcion": (
            "Acceso de consulta a la información "
            "de Suministros."
        ),

        "permisos": [
            "suministros.access",
            "suministros.release.view",
            "suministros.asn.view",
            "suministros.etiquetas.view",
            "suministros.packing_list.view",
        ],
    },

    {
        "codigo": "GESTOR_ACCESOS",

        "nombre": "Gestor de accesos",

        "descripcion": (
            "Administración de usuarios, aplicaciones "
            "y accesos de la plataforma."
        ),

        "permisos": [
            "gestion_accesos.access",
            "gestion_accesos.solicitudes.view",
            "gestion_accesos.solicitudes.manage",
            "gestion_accesos.invitaciones.view",
            "gestion_accesos.invitaciones.manage",
            "gestion_accesos.usuarios.view",
            "gestion_accesos.usuarios.manage",
            "gestion_accesos.proveedores.view",
            "gestion_accesos.proveedores.manage",
            "gestion_accesos.roles.view",
            "gestion_accesos.roles.manage",
            "gestion_accesos.permisos.view",
            "gestion_accesos.permisos.assign",
            "gestion_accesos.auditoria.view",
        ],
    },

]
