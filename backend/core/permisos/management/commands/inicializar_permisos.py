
from django.core.management.base import (
    BaseCommand,
    CommandError,
)

from django.db import transaction

from core.aplicaciones.models import Aplicacion

from core.aplicaciones.catalogo import (
    APLICACIONES_INICIALES,
)

from core.permisos.models import Permiso, Rol

from core.permisos.catalogo import (
    PERMISOS_POR_APLICACION,
    ROLES_INICIALES,
)


class Command(BaseCommand):

    help = (
        "Inicializa el catálogo de aplicaciones, "
        "permisos y roles de la plataforma."
    )

    @transaction.atomic
    def handle(self, *args, **options):

        aplicaciones_creadas = 0
        permisos_creados = 0
        roles_creados = 0

        self.stdout.write(
            "\nInicializando catálogo de accesos...\n"
        )

        # ==========================================
        # REGISTRAR APLICACIONES
        # ==========================================

        self.stdout.write("APLICACIONES")

        for datos in APLICACIONES_INICIALES:

            aplicacion, creada = (
                Aplicacion.objects.get_or_create(

                    codigo=datos["codigo"],

                    defaults={
                        "nombre": datos["nombre"],
                        "descripcion": datos["descripcion"],
                        "activa": datos["activa"],
                        "orden": datos["orden"],
                    },

                )
            )

            if creada:

                aplicaciones_creadas += 1

                self.stdout.write(
                    self.style.SUCCESS(
                        f"  [CREADA] {aplicacion.codigo}"
                    )
                )

            else:

                self.stdout.write(
                    f"  [EXISTENTE] {aplicacion.codigo}"
                )

        # ==========================================
        # REGISTRAR PERMISOS
        # ==========================================

        self.stdout.write("\nPERMISOS")

        for codigo_aplicacion, permisos in (
            PERMISOS_POR_APLICACION.items()
        ):

            try:

                aplicacion = Aplicacion.objects.get(
                    codigo=codigo_aplicacion,
                )

            except Aplicacion.DoesNotExist as exc:

                raise CommandError(
                    f"No existe la aplicación "
                    f"{codigo_aplicacion}."
                ) from exc

            for codigo, nombre in permisos:

                permiso, creado = (
                    Permiso.objects.get_or_create(

                        codigo=codigo,

                        defaults={
                            "aplicacion": aplicacion,
                            "nombre": nombre,
                            "activo": True,
                        },

                    )
                )

                if permiso.aplicacion_id != aplicacion.id:

                    raise CommandError(
                        f"El permiso {codigo} pertenece "
                        "a una aplicación diferente."
                    )

                if creado:

                    permisos_creados += 1

                    self.stdout.write(
                        self.style.SUCCESS(
                            f"  [CREADO] {codigo}"
                        )
                    )

                else:

                    self.stdout.write(
                        f"  [EXISTENTE] {codigo}"
                    )

        # ==========================================
        # REGISTRAR ROLES
        # ==========================================

        self.stdout.write("\nROLES")

        for datos in ROLES_INICIALES:

            codigos = set(datos["permisos"])

            permisos = list(
                Permiso.objects.filter(
                    codigo__in=codigos,
                )
            )

            encontrados = {
                permiso.codigo
                for permiso in permisos
            }

            faltantes = codigos - encontrados

            if faltantes:

                raise CommandError(
                    f"Permisos faltantes para "
                    f"{datos['codigo']}: "
                    f"{', '.join(sorted(faltantes))}"
                )

            rol, creado = Rol.objects.get_or_create(

                codigo=datos["codigo"],

                defaults={
                    "nombre": datos["nombre"],
                    "descripcion": datos["descripcion"],
                    "activo": True,
                },

            )

            if creado:

                rol.permisos.set(permisos)

                roles_creados += 1

                self.stdout.write(
                    self.style.SUCCESS(
                        f"  [CREADO] {rol.codigo} "
                        f"({len(permisos)} permisos)"
                    )
                )

            else:

                self.stdout.write(
                    f"  [EXISTENTE] {rol.codigo} "
                    "(configuración conservada)"
                )

        # ==========================================
        # RESUMEN
        # ==========================================

        self.stdout.write("\nRESUMEN")

        self.stdout.write(
            f"Aplicaciones nuevas: "
            f"{aplicaciones_creadas}"
        )

        self.stdout.write(
            f"Permisos nuevos: "
            f"{permisos_creados}"
        )

        self.stdout.write(
            f"Roles nuevos: "
            f"{roles_creados}"
        )

        self.stdout.write(
            self.style.SUCCESS(
                "\nCatálogo inicializado correctamente."
            )
        )
