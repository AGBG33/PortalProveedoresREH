
from django.db import models


class Aplicacion(models.Model):

    codigo = models.CharField(
        max_length=50,
        unique=True,
        verbose_name="Código de aplicación",
    )

    nombre = models.CharField(
        max_length=150,
        verbose_name="Nombre",
    )

    descripcion = models.TextField(
        blank=True,
        default="",
        verbose_name="Descripción",
    )

    activa = models.BooleanField(
        default=True,
        verbose_name="Activa",
    )

    orden = models.PositiveIntegerField(
        default=0,
        verbose_name="Orden de visualización",
    )

    created_at = models.DateTimeField(
        auto_now_add=True,
        verbose_name="Fecha de creación",
    )

    updated_at = models.DateTimeField(
        auto_now=True,
        verbose_name="Última actualización",
    )

    class Meta:
        db_table = "core_aplicaciones"

        verbose_name = "Aplicación"
        verbose_name_plural = "Aplicaciones"

        ordering = ["orden", "nombre"]

    def __str__(self):
        return f"{self.codigo} - {self.nombre}"
