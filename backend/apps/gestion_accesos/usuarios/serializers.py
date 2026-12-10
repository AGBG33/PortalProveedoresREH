
from django.contrib.auth import get_user_model

from rest_framework import serializers


Usuario = get_user_model()


# ==========================================
# FILTROS DE CONSULTA
# ==========================================

class FiltrosUsuariosSerializer(serializers.Serializer):

    buscar = serializers.CharField(
        required=False,
        allow_blank=True,
        max_length=150,
    )

    tipo_usuario = serializers.ChoiceField(
        choices=["INTERNO", "EXTERNO"],
        required=False,
    )

    activo = serializers.BooleanField(
        required=False,
    )


# ==========================================
# INFORMACIÓN DE USUARIOS
# ==========================================

class UsuarioListadoSerializer(serializers.ModelSerializer):

    nombre_completo = serializers.SerializerMethodField()

    microsoft_vinculado = serializers.SerializerMethodField()

    roles = serializers.SerializerMethodField()

    class Meta:

        model = Usuario

        fields = (
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "nombre_completo",
            "tipo_usuario",
            "is_active",
            "microsoft_vinculado",
            "roles",
            "date_joined",
            "last_login",
            "updated_at",
        )

        read_only_fields = fields

    def get_nombre_completo(self, obj):

        return (
            obj.get_full_name()
            or obj.username
        )

    def get_microsoft_vinculado(self, obj):

        return bool(
            obj.azure_tenant_id
            and obj.azure_object_id
        )

    def get_roles(self, obj):

        asignaciones = getattr(
            obj,
            "asignaciones_consulta",
            [],
        )

        return [

            {
                "id": asignacion.rol_id,

                "codigo": asignacion.rol.codigo,

                "nombre": asignacion.rol.nombre,

                "activo": asignacion.activo,

                "rol_activo": asignacion.rol.activo,
            }

            for asignacion in asignaciones

        ]


# ==========================================
# VALIDACIÓN DE CAMPOS ADMINISTRATIVOS
# ==========================================

class SerializerCamposEstrictos(serializers.Serializer):

    def to_internal_value(self, data):

        if not isinstance(data, dict):
            raise serializers.ValidationError(
                "Se esperaba un objeto JSON."
            )

        desconocidos = set(data.keys()) - set(self.fields)

        if desconocidos:
            raise serializers.ValidationError({
                campo: "No está permitido modificar este campo."
                for campo in desconocidos
            })

        return super().to_internal_value(data)


class ActualizarUsuarioSerializer(
    SerializerCamposEstrictos
):

    first_name = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=False,
    )

    last_name = serializers.CharField(
        max_length=150,
        required=False,
        allow_blank=True,
    )

    def validate(self, attrs):

        if not attrs:
            raise serializers.ValidationError(
                "No se proporcionaron cambios."
            )

        return attrs


class EstadoUsuarioSerializer(
    SerializerCamposEstrictos
):

    is_active = serializers.BooleanField(
        required=True,
    )
