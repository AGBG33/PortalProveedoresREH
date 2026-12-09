
from django.contrib.auth import get_user_model

from rest_framework import serializers


Usuario = get_user_model()


class UsuarioSesionSerializer(serializers.ModelSerializer):

    nombre_completo = serializers.SerializerMethodField()

    class Meta:

        model = Usuario

        fields = [
            "id",
            "username",
            "email",
            "first_name",
            "last_name",
            "nombre_completo",
            "tipo_usuario",
            "is_active",
        ]

        read_only_fields = fields

    def get_nombre_completo(self, obj):

        return obj.get_full_name() or obj.username
