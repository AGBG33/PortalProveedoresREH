from django.db import models
from django.contrib.auth.models import AbstractUser


class Usuario(AbstractUser):

    class TipoUsuario(models.TextChoices):
        INTERNO = "INTERNO", "Usuario interno"
        EXTERNO = "EXTERNO", "Usuario externo"

    tipo_usuario = models.CharField(
        max_length=10,
        choices=TipoUsuario.choices,
        default=TipoUsuario.EXTERNO,
        verbose_name="Tipo de usuario",
    )

    azure_object_id = models.UUIDField(
        null=True,
        blank=True,
        verbose_name="Object ID de Azure",
    )

    azure_tenant_id = models.UUIDField(
        null=True,
        blank=True,
        verbose_name="Tenant ID de Azure",
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Última actualización",
    )

    class Meta:
        verbose_name = "Usuario"
        verbose_name_plural = "Usuarios"

        constraints = [
            models.UniqueConstraint(
                fields=[
                    "azure_tenant_id",
                    "azure_object_id",
                ],
                name="unique_usuario_azure",
            ),
            models.CheckConstraint(
                condition=(
                    models.Q(
                        azure_tenant_id__isnull=True,
                        azure_object_id__isnull=True,
                    )
                    |
                    models.Q(
                        azure_tenant_id__isnull=False,
                        azure_object_id__isnull=False,
                    )
                ),
                name="usuario_azure_identidad_completa",
            ),
        ]

    def __str__(self):
        return self.email or self.username