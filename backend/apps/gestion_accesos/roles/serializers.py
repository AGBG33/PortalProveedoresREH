from rest_framework import serializers
from core.permisos.models import Permiso, Rol

class CamposEstrictosSerializer(serializers.Serializer):
    def to_internal_value(self, data):
        if not isinstance(data, dict):
            raise serializers.ValidationError("Se esperaba un objeto JSON.")
        desconocidos = set(data) - set(self.fields)
        if desconocidos:
            raise serializers.ValidationError({c: "Campo no permitido." for c in desconocidos})
        return super().to_internal_value(data)

class PermisoSerializer(serializers.ModelSerializer):
    aplicacion = serializers.CharField(source="aplicacion.codigo")
    aplicacion_nombre = serializers.CharField(source="aplicacion.nombre")
    aplicacion_activa = serializers.BooleanField(source="aplicacion.activa")
    class Meta:
        model = Permiso
        fields = ("id", "codigo", "nombre", "descripcion", "activo", "aplicacion", "aplicacion_nombre", "aplicacion_activa")

class RolSerializer(serializers.ModelSerializer):
    permisos = PermisoSerializer(many=True)
    protegido = serializers.SerializerMethodField()
    usuarios_asignados = serializers.IntegerField(source="total_usuarios_asignados", read_only=True)
    class Meta:
        model = Rol
        fields = ("id", "codigo", "nombre", "descripcion", "activo", "permisos", "protegido", "usuarios_asignados")
    def get_protegido(self, obj):
        return any(p.aplicacion.codigo != "SUMINISTROS" for p in obj.permisos.all())

class CrearRolSerializer(CamposEstrictosSerializer):
    codigo = serializers.RegexField(regex=r"\A[A-Z][A-Z0-9_]*\Z", max_length=100)
    nombre = serializers.CharField(max_length=150)
    descripcion = serializers.CharField(required=False, allow_blank=True, default="")
    activo = serializers.BooleanField(default=True)
    permiso_ids = serializers.ListField(child=serializers.IntegerField(min_value=1), allow_empty=False, max_length=200)

class ActualizarRolSerializer(CamposEstrictosSerializer):
    nombre = serializers.CharField(max_length=150, required=False)
    descripcion = serializers.CharField(required=False, allow_blank=True)
    activo = serializers.BooleanField(required=False)
    permiso_ids = serializers.ListField(child=serializers.IntegerField(min_value=1), required=False, allow_empty=False, max_length=200)
    def validate(self, attrs):
        if not attrs:
            raise serializers.ValidationError("No se proporcionaron cambios.")
        return attrs

class AsignarRolSerializer(CamposEstrictosSerializer):
    rol_id = serializers.IntegerField(min_value=1)
    activo = serializers.BooleanField(required=True)
